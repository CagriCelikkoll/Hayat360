// Bu betik, Koruma Modu sunucusunun doğru ve güvenli çalıştığını BİLGİSAYARDAN dener.
// Uygulamanın GERÇEK kodunu (araclar/korumaSunucu.js) kullanır; konum uydurmadır (Ankara, Kızılay civarı).
// Önce sunucu/kurulum.sql Supabase'de çalıştırılmış ve .env doldurulmuş olmalı.
// Çalıştırma: node betikler/koruma-sunucu-testi.mjs   (Uygulamanın parçası değildir.)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projeKlasoru = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const envDosyasi = path.join(projeKlasoru, '.env');

// .env'i, korumaSunucu.js yüklenmeden ÖNCE okuyoruz; çünkü o dosya adresi açılırken alıyor
if (fs.existsSync(envDosyasi)) {
  process.loadEnvFile(envDosyasi);
}
const sunucu = await import('../araclar/korumaSunucu.js');

if (!sunucu.sunucuAyarliMi()) {
  console.log('Koruma Modu henüz ayarlanmadı: .env dosyası yok, eksik ya da anahtar "sb_publishable_" ile başlamıyor.');
  process.exit(1);
}

// Her denemenin sonucunu yazar ve kaç tanesinin kaldığını sayar
let kalanSayisi = 0;
function kontrolEt(ad, dogruMu, ayrinti) {
  if (!dogruMu) {
    kalanSayisi = kalanSayisi + 1;
  }
  console.log((dogruMu ? 'GEÇTİ  ' : 'KALDI  ') + ad + (dogruMu ? '' : '\n         Gelen: ' + JSON.stringify(ayrinti)));
}

// Uygulamanın yapmadığı, kötü niyetli birinin deneyebileceği istekler için: sunucuya doğrudan sorar
async function dogrudanSor(yol, yontem, govde) {
  try {
    const cevap = await fetch(process.env.EXPO_PUBLIC_SUPABASE_URL.trim().replace(/\/+$/, '') + '/rest/v1/' + yol, {
      method: yontem,
      headers: { apikey: process.env.EXPO_PUBLIC_SUPABASE_ANAHTARI.trim(), 'Content-Type': 'application/json' },
      body: govde ? JSON.stringify(govde) : undefined,
      signal: AbortSignal.timeout(15000),
    });
    return { durum: cevap.status, veri: await cevap.json().catch(() => null) };
  } catch (hata) {
    return { durum: 0, veri: String(hata) };
  }
}
// 42501 = PostgreSQL'in "yetkin yok" kodu. Başka bir hata (ör. tablo bulunamadı) testi geçirmez.
const yetkiYok = (cevap) => cevap.veri !== null && cevap.veri.code === '42501';

const uydurmaKonum = { enlem: 39.920756, boylam: 32.854049, dogruluk: 120, pil: 34, konumZamani: Date.now() - 60000 };

console.log('\nKoruma Modu sunucu testi (uydurma konumla)\n');

// 1) Başlat
const baslangic = await sunucu.korumaBaslat();
kontrolEt('1. Başlat: iki kod üretildi', baslangic.basarili
  && /^[0-9a-f]{64}$/.test(baslangic.cihazAnahtari)
  && /^[A-HJ-NP-Z2-9]{10}$/.test(baslangic.paylasimKodu), { ...baslangic, cihazAnahtari: '(gizli)' });
if (!baslangic.basarili) {
  console.log('\nBaşlatılamadığı için diğer denemeler yapılamadı.');
  process.exit(1);
}
const { cihazAnahtari, paylasimKodu } = baslangic;

try {
  // 2) Gönder
  let sonuc = await sunucu.konumGonder(cihazAnahtari, uydurmaKonum);
  kontrolEt('2. Konum gönderildi', sonuc.basarili, sonuc);

  // 3) Doğru kodla oku
  sonuc = await sunucu.sonKonumuGetir(paylasimKodu);
  const gelen = sonuc.konum || {};
  kontrolEt('3. Doğru kodla okundu, bilgiler aynı', sonuc.basarili
    && gelen.enlem === uydurmaKonum.enlem && gelen.boylam === uydurmaKonum.boylam
    && gelen.dogruluk === 120 && gelen.pil === 34
    && gelen.konumZamani === uydurmaKonum.konumZamani
    && Number.isFinite(gelen.sunucuZamani), sonuc);

  // 4) Yanlış kodla oku: boş dönmeli
  const yanlisKod = (paylasimKodu[0] === 'A' ? 'B' : 'A') + paylasimKodu.slice(1); // Sadece ilk harf farklı
  sonuc = await sunucu.sonKonumuGetir(yanlisKod);
  kontrolEt('4. Yanlış kodla okuma boş döndü', sonuc.basarili && sonuc.konum === null, sonuc);

  // 5) Tabloyu doğrudan okumayı ve değiştirmeyi dene: reddedilmeli
  let cevap = await dogrudanSor('koruma_konumlari?select=*', 'GET');
  kontrolEt('5. Tabloyu doğrudan okuma reddedildi', yetkiYok(cevap), cevap);
  cevap = await dogrudanSor('koruma_konumlari', 'POST', { cihaz_anahtari: 'sahte', paylasim_kodu: 'sahte' });
  kontrolEt('6. Tabloya doğrudan yazma reddedildi', yetkiYok(cevap), cevap);
  cevap = await dogrudanSor('rpc/eski_kayitlari_sil', 'POST', {});
  kontrolEt('7. İç temizlik fonksiyonunu çağırma reddedildi', yetkiYok(cevap), cevap);

  // 8) Boş koordinat: uygulamanın kontrolünü atlayıp sunucunun da reddettiğini görelim
  cevap = await dogrudanSor('rpc/konum_gonder', 'POST', {
    p_cihaz_anahtari: cihazAnahtari, p_enlem: null, p_boylam: null, p_dogruluk: null, p_pil: null,
    p_konum_zamani: new Date().toISOString(),
  });
  kontrolEt('8. Boş koordinat kabul edilmedi', cevap.veri === 'gecersiz_konum', cevap);

  // 9) Daha eski bir konum, yenisinin üzerine yazmamalı
  sonuc = await sunucu.konumGonder(cihazAnahtari, { ...uydurmaKonum, konumZamani: uydurmaKonum.konumZamani - 60000 });
  kontrolEt('9. Eski konum yenisinin üzerine yazmadı', sonuc.neden === 'eski_konum', sonuc);
} finally {
  // 10) Sil. "finally": yukarıda bir şey ters gitse bile test verisi sunucuda kalmasın
  const silme = await sunucu.verimiSil(cihazAnahtari);
  kontrolEt('10. Veri silindi', silme.basarili && silme.silindi, silme);
}

// 11) Eski kodla tekrar oku: boş dönmeli
const silinenOkuma = await sunucu.sonKonumuGetir(paylasimKodu);
kontrolEt('11. Silindikten sonra eski kod boş döndü', silinenOkuma.basarili && silinenOkuma.konum === null, silinenOkuma);
const silineneGonderme = await sunucu.konumGonder(cihazAnahtari, uydurmaKonum);
kontrolEt('12. Silindikten sonra eski anahtarla gönderilemedi', silineneGonderme.neden === 'anahtar_yok', silineneGonderme);

console.log(kalanSayisi === 0 ? '\nSONUÇ: Bütün denemeler geçti.' : '\nSONUÇ: ' + kalanSayisi + ' deneme KALDI.');
process.exitCode = kalanSayisi === 0 ? 0 : 1;
