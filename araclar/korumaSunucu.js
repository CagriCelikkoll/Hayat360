// Bu dosya Koruma Modu'nun sunucuyla (Supabase) konuşan kısmıdır.
// Uygulamada fetch kullanan tek dosya budur. İnternete çıkan diğer özellik, sadece kullanıcı
// "indir"e basınca çalışan Çevrimdışı Harita'dır (araclar/cevrimdisiHarita.js). Kalan her şey internetsiz çalışır.
// sunucu/kurulum.sql içindeki 4 fonksiyonu çağırır: başlat, konum gönder, son konumu getir, verimi sil.
// Hiçbir fonksiyon hata fırlatmaz: { basarili: true, ... } ya da { basarili: false, neden, mesaj } döndürür.

// Adres ve anahtar .env dosyasından gelir (APK'da EAS ortam değişkenlerinden).
// Expo bu yazıları derlerken değiştirir; bu yüzden isimleri tam olarak böyle yazılmalı.
const SUNUCU_ADRESI = (process.env.EXPO_PUBLIC_SUPABASE_URL || '').trim().replace(/\/+$/, ''); // Sondaki "/" silinir
const SUNUCU_ANAHTARI = (process.env.EXPO_PUBLIC_SUPABASE_ANAHTARI || '').trim();

const ZAMAN_ASIMI = 15000; // 15 saniye içinde cevap gelmezse vazgeç

// Şu anda yolda olan konum gönderimleri. Koruma Modu kapatılınca hepsi yarıda kesilir.
let yoldakiGonderimler = [];

export function gonderimleriIptalEt() {
  for (const iptalEdici of yoldakiGonderimler) {
    iptalEdici.abort();
  }
}

// Kullanıcı kodu küçük harfle ya da boşluklu yazabilir: "abcde 23456" -> "ABCDE23456"
export function koduTemizle(kod) {
  return String(kod || '').replace(/[\s-]/g, '').toUpperCase();
}

// Adres ve anahtar girilmiş mi? Ekranlar bunu sorup gerekirse "henüz ayarlanmadı" yazar.
export function sunucuAyarliMi() {
  if (!SUNUCU_ADRESI.startsWith('https://')) {
    return false;
  }
  // Sadece herkese açık "publishable" anahtar kabul edilir.
  // Gizli anahtar (sb_secret_...) yanlışlıkla yazılırsa hiç kullanılmaz.
  return SUNUCU_ANAHTARI.startsWith('sb_publishable_');
}

// Sunucudaki bir SQL fonksiyonunu çağırır. Aşağıdaki 4 fonksiyonun ortak parçasıdır.
async function sunucuyuCagir(fonksiyonAdi, bilgiler) {
  if (!sunucuAyarliMi()) {
    return { basarili: false, neden: 'ayarlanmadi', mesaj: 'Koruma Modu henüz ayarlanmadı.' };
  }

  // Süre dolunca isteği iptal eden düzenek
  const iptalEdici = new AbortController();
  const zamanlayici = setTimeout(() => iptalEdici.abort(), ZAMAN_ASIMI);
  if (fonksiyonAdi === 'konum_gonder') {
    yoldakiGonderimler.push(iptalEdici);
  }

  try {
    const cevap = await fetch(SUNUCU_ADRESI + '/rest/v1/rpc/' + fonksiyonAdi, {
      method: 'POST',
      headers: { apikey: SUNUCU_ANAHTARI, 'Content-Type': 'application/json' },
      body: JSON.stringify(bilgiler),
      signal: iptalEdici.signal,
    });
    if (!cevap.ok) {
      return {
        basarili: false,
        neden: 'sunucu_hatasi',
        mesaj: 'Sunucu isteği kabul etmedi (kod ' + cevap.status + ').',
      };
    }
    const veri = await cevap.json();
    return { basarili: true, veri: veri };
  } catch (hata) {
    // İnternet yok, süre doldu ya da cevap okunamadı: uygulama çökmez, sadece haber verir
    return { basarili: false, neden: 'baglanti_yok', mesaj: 'Sunucuya ulaşılamadı. İnternet bağlantısı olmayabilir.' };
  } finally {
    clearTimeout(zamanlayici);
    yoldakiGonderimler = yoldakiGonderimler.filter((digeri) => digeri !== iptalEdici);
  }
}

// 1) Başlat: sunucuda yeni kayıt açar.
// Sonuç: { basarili: true, cihazAnahtari (gizli, telefonda kalır), paylasimKodu (yakınlara verilir) }
export async function korumaBaslat() {
  const sonuc = await sunucuyuCagir('koruma_baslat', {});
  if (!sonuc.basarili) {
    return sonuc;
  }
  const satir = Array.isArray(sonuc.veri) ? sonuc.veri[0] : null;
  if (!satir || !satir.cihaz_anahtari || !satir.paylasim_kodu) {
    return { basarili: false, neden: 'sunucu_hatasi', mesaj: 'Sunucudan beklenen cevap gelmedi.' };
  }
  return { basarili: true, cihazAnahtari: satir.cihaz_anahtari, paylasimKodu: satir.paylasim_kodu };
}

// 2) Konum gönder. konum = { enlem, boylam, dogruluk, pil, konumZamani }
// dogruluk metre, pil 0-100 arası (bilinmiyorsa null), konumZamani konumun alındığı an (milisaniye).
// Başarısızsa neden: 'gecersiz_konum', 'eski_konum', 'anahtar_yok', 'baglanti_yok', 'sunucu_hatasi', 'ayarlanmadi'
export async function konumGonder(cihazAnahtari, konum) {
  // Konum alınamadıysa boş koordinat göndermiyoruz
  const konumTamam =
    konum &&
    Number.isFinite(konum.enlem) &&
    Number.isFinite(konum.boylam) &&
    Number.isFinite(konum.konumZamani);
  if (!konumTamam) {
    return { basarili: false, neden: 'gecersiz_konum', mesaj: 'Konum alınamadığı için gönderilmedi.' };
  }

  const sonuc = await sunucuyuCagir('konum_gonder', {
    p_cihaz_anahtari: cihazAnahtari,
    p_enlem: konum.enlem,
    p_boylam: konum.boylam,
    p_dogruluk: Number.isFinite(konum.dogruluk) ? konum.dogruluk : null,
    p_pil: Number.isFinite(konum.pil) ? Math.round(konum.pil) : null,
    p_konum_zamani: new Date(konum.konumZamani).toISOString(),
  });
  if (!sonuc.basarili) {
    return sonuc;
  }

  if (sonuc.veri === 'kaydedildi') {
    return { basarili: true };
  }
  if (sonuc.veri === 'anahtar_yok') {
    return { basarili: false, neden: 'anahtar_yok', mesaj: 'Sunucudaki kayıt silinmiş. Koruma Modu’nu yeniden başlat.' };
  }
  if (sonuc.veri === 'eski_konum') {
    return { basarili: false, neden: 'eski_konum', mesaj: 'Sunucuda daha yeni bir konum var ya da bu konum çok eski.' };
  }
  return { basarili: false, neden: 'gecersiz_konum', mesaj: 'Sunucu bu konumu geçerli bulmadı.' };
}

// 3) Son konumu getir (yakının telefonunda çalışır).
// Sonuç: { basarili: true, konum: null } -> gösterilecek konum yok (kod yanlış, veri silinmiş ya da çok eski)
//        { basarili: true, konum: { enlem, boylam, dogruluk, pil, konumZamani, sunucuZamani } }
export async function sonKonumuGetir(paylasimKodu) {
  const sonuc = await sunucuyuCagir('son_konumu_getir', { p_paylasim_kodu: koduTemizle(paylasimKodu) });
  if (!sonuc.basarili) {
    return sonuc;
  }
  const satir = Array.isArray(sonuc.veri) ? sonuc.veri[0] : null;
  if (!satir) {
    return { basarili: true, konum: null };
  }
  return {
    basarili: true,
    konum: {
      enlem: satir.enlem,
      boylam: satir.boylam,
      dogruluk: satir.dogruluk,
      pil: satir.pil,
      konumZamani: Date.parse(satir.konum_zamani), // Milisaniyeye çevir
      sunucuZamani: Date.parse(satir.sunucu_zamani),
    },
  };
}

// 4) Verimi sil: sunucudaki satırı siler, paylaşım kodu artık çalışmaz.
// silindi: false ise sunucuda zaten kayıt yoktu.
export async function verimiSil(cihazAnahtari) {
  const sonuc = await sunucuyuCagir('verimi_sil', { p_cihaz_anahtari: cihazAnahtari });
  if (!sonuc.basarili) {
    return sonuc;
  }
  return { basarili: true, silindi: sonuc.veri === true };
}
