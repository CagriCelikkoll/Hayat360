-- Bu dosya "Koruma Modu"nun sunucu tarafını kurar. Supabase'de SQL Editor'e yapıştırılıp bir kez çalıştırılır.
-- Sunucuda her telefon için TEK satır durur: sadece son konum. Geçmiş (nerelere gittiği) tutulmaz.
-- Tabloya kimse doğrudan erişemez; uygulama sadece aşağıdaki 4 fonksiyonu çağırabilir.
-- Tekrar çalıştırmak zararsızdır, kayıtlı verileri silmez. İçinde gizli bilgi yoktur.


-- ---------------------------------------------------------------------------
-- 1) TABLO
-- ---------------------------------------------------------------------------

-- pgcrypto: tahmin edilemeyen (kriptografik) rastgele sayı üretir. Kodları bununla yapıyoruz.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.koruma_konumlari (
  cihaz_anahtari   text primary key,        -- Gizli: sadece telefonda durur. Konum yazar ve siler.
  paylasim_kodu    text not null unique,    -- Yakınlara verilir. Sadece son konumu okur.
  olusturma_zamani timestamptz not null default now(),

  -- Aşağıdakiler ilk konum gelene kadar boştur
  enlem            double precision,
  boylam           double precision,
  dogruluk         double precision,        -- Hata payı, metre (ör. 120 -> "yaklaşık ±120 m")
  pil              integer,                 -- 0-100 arası. Telefon söyleyemezse boş kalır.
  konum_zamani     timestamptz,             -- Telefonun konumu ALDIĞI zaman
  sunucu_zamani    timestamptz              -- Konumun sunucuya ULAŞTIĞI zaman
);

-- RLS (satır güvenliği) açık ve hiç izin kuralı yok: yani doğrudan erişim tamamen kapalı.
alter table public.koruma_konumlari enable row level security;

-- İkinci kilit: uygulamanın kullandığı rollerin (anon, authenticated) tablo yetkisini de alıyoruz.
revoke all on table public.koruma_konumlari from public, anon, authenticated;


-- ---------------------------------------------------------------------------
-- 2) YARDIMCI FONKSİYONLAR (uygulama bunları çağıramaz)
-- ---------------------------------------------------------------------------

-- "security definer": fonksiyon, çağıranın değil sahibinin yetkisiyle çalışır.
--   Böylece uygulama tabloyu göremez ama fonksiyon görebilir.
-- "search_path = ''": fonksiyon tabloları sadece tam adıyla (public.koruma_konumlari) bulur.
--   Böylece kimse aynı isimli sahte bir tabloyla fonksiyonu kandıramaz.

-- 10 karakterlik paylaşım kodu üretir. Birbirine benzeyen 0-O ve 1-I harflerini kullanmaz.
-- 32 harften 10 tane: yaklaşık 1.000.000.000.000.000 (bin trilyon) farklı kod demektir.
create or replace function public.paylasim_kodu_uret()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  harfler text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   -- 32 harf ve rakam
  rastgele bytea := extensions.gen_random_bytes(10);     -- 10 rastgele sayı (her biri 0-255)
  kod text := '';
begin
  for sira in 0..9 loop
    -- Sayının 32'ye bölümünden kalan (0-31) bize bir harf seçtirir
    kod := kod || substr(harfler, get_byte(rastgele, sira) % 32 + 1, 1);
  end loop;
  return kod;
end;
$$;

-- 7 günden eski kayıtları siler.
create or replace function public.eski_kayitlari_sil()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.koruma_konumlari
  -- Hiç konum gelmediyse satırın oluşturulduğu zamana bakılır
  where coalesce(sunucu_zamani, olusturma_zamani) < now() - interval '7 days'
     or konum_zamani < now() - interval '7 days';
end;
$$;


-- ---------------------------------------------------------------------------
-- 3) UYGULAMANIN ÇAĞIRDIĞI 4 FONKSİYON
-- ---------------------------------------------------------------------------

-- 3.1) BAŞLAT: yeni bir satır açar, iki kodu üretip telefona verir.
create or replace function public.koruma_baslat()
returns table (cihaz_anahtari text, paylasim_kodu text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  yeni_anahtar text := encode(extensions.gen_random_bytes(32), 'hex');  -- 64 karakter
  yeni_kod text := public.paylasim_kodu_uret();
begin
  -- Zamanlanmış temizlik çalışmasa bile eski kayıtlar burada da silinir
  perform public.eski_kayitlari_sil();

  insert into public.koruma_konumlari (cihaz_anahtari, paylasim_kodu)
  values (yeni_anahtar, yeni_kod);

  return query select yeni_anahtar, yeni_kod;
end;
$$;

-- 3.2) KONUM GÖNDER: telefonun satırındaki eski konumun üzerine yazar.
-- Cevap: 'kaydedildi', 'gecersiz_konum', 'eski_konum' ya da 'anahtar_yok'
create or replace function public.konum_gonder(
  p_cihaz_anahtari text,
  p_enlem double precision,
  p_boylam double precision,
  p_dogruluk double precision,
  p_pil integer,
  p_konum_zamani timestamptz
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  -- Telefonun saati ileriyse konum "gelecekten" gelmiş görünmesin
  duzgun_zaman timestamptz := least(p_konum_zamani, now());
  kayitli_zaman timestamptz;
begin
  -- Boş ya da dünyada olmayan koordinatı kabul etme
  if p_enlem is null or p_boylam is null or p_konum_zamani is null
     or p_enlem not between -90 and 90
     or p_boylam not between -180 and 180 then
    return 'gecersiz_konum';
  end if;

  -- Satırı bul ve işimiz bitene kadar kilitle (aynı anda iki gönderim karışmasın)
  select k.konum_zamani into kayitli_zaman
  from public.koruma_konumlari k
  where k.cihaz_anahtari = p_cihaz_anahtari
  for update;

  if not found then
    return 'anahtar_yok';   -- Veri silinmiş ya da anahtar yanlış
  end if;

  -- 7 günden eski ya da kayıtlı olandan daha eski bir konum, yenisinin üzerine yazmasın
  if duzgun_zaman < now() - interval '7 days' or duzgun_zaman < kayitli_zaman then
    return 'eski_konum';
  end if;

  update public.koruma_konumlari k
  set enlem = p_enlem,
      boylam = p_boylam,
      -- Doğruluk ve pil anlamsızsa boş bırak; konum yine de kaydedilsin
      dogruluk = case when p_dogruluk between 0 and 1000000 then p_dogruluk end,
      pil = case when p_pil between 0 and 100 then p_pil end,
      konum_zamani = duzgun_zaman,
      sunucu_zamani = now()
  where k.cihaz_anahtari = p_cihaz_anahtari;

  return 'kaydedildi';
end;
$$;

-- 3.3) SON KONUMU GETİR: paylaşım kodunu bilen yakın, son konumu okur.
-- Kod yanlışsa, veri silindiyse ya da konum 7 günden eskiyse BOŞ döner. Cihaz anahtarını asla vermez.
create or replace function public.son_konumu_getir(p_paylasim_kodu text)
returns table (
  enlem double precision,
  boylam double precision,
  dogruluk double precision,
  pil integer,
  konum_zamani timestamptz,
  sunucu_zamani timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  return query
  select k.enlem, k.boylam, k.dogruluk, k.pil, k.konum_zamani, k.sunucu_zamani
  from public.koruma_konumlari k
  where k.paylasim_kodu = p_paylasim_kodu
    -- Temizlik görevi hiç çalışmasa bile 7 günden eski konum gösterilmez
    and k.konum_zamani >= now() - interval '7 days'
    and k.sunucu_zamani >= now() - interval '7 days';
end;
$$;

-- 3.4) VERİMİ SİL: telefonun satırını tamamen siler. Paylaşım kodu da geçersiz olur.
-- Cevap: silinecek satır vardıysa true, yoksa false
create or replace function public.verimi_sil(p_cihaz_anahtari text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.koruma_konumlari k
  where k.cihaz_anahtari = p_cihaz_anahtari;
  return found;
end;
$$;


-- ---------------------------------------------------------------------------
-- 4) KİM NEYİ ÇAĞIRABİLİR?
-- ---------------------------------------------------------------------------

-- Yeni fonksiyonları normalde herkes çağırabilir. Önce hepsini kapatıyoruz...
revoke all on function public.paylasim_kodu_uret() from public, anon, authenticated;
revoke all on function public.eski_kayitlari_sil() from public, anon, authenticated;
revoke all on function public.koruma_baslat() from public, anon, authenticated;
revoke all on function public.konum_gonder(text, double precision, double precision, double precision, integer, timestamptz)
  from public, anon, authenticated;
revoke all on function public.son_konumu_getir(text) from public, anon, authenticated;
revoke all on function public.verimi_sil(text) from public, anon, authenticated;

-- ...sonra uygulamaya (anon) sadece gereken 4 tanesini açıyoruz.
grant execute on function public.koruma_baslat() to anon;
grant execute on function public.konum_gonder(text, double precision, double precision, double precision, integer, timestamptz)
  to anon;
grant execute on function public.son_konumu_getir(text) to anon;
grant execute on function public.verimi_sil(text) to anon;


-- ---------------------------------------------------------------------------
-- 5) OTOMATİK TEMİZLİK: her gece saat 03:00'te (UTC) eski kayıtları sil
-- ---------------------------------------------------------------------------

-- pg_cron, veritabanının çalar saatidir. Kurulamazsa sadece uyarı verir, kurulumun geri kalanı bozulmaz.
do $$
begin
  create extension if not exists pg_cron with schema pg_catalog;
  grant usage on schema cron to postgres;
  grant all privileges on all tables in schema cron to postgres;
  perform cron.schedule('koruma-eski-kayitlar', '0 3 * * *', 'select public.eski_kayitlari_sil()');
exception when others then
  raise warning 'Otomatik temizlik kurulamadı: %', sqlerrm;
end;
$$;

-- Supabase'e "yeni fonksiyonlar var, listeni yenile" haberi verir
notify pgrst, 'reload schema';
