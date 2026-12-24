// Bu dosya telefonda kalıcı bilgi saklamak için AsyncStorage yardımcılarını içerir.
// Bilgiler bu telefonda saklanır; bu dosya internete bir şey göndermez. (Sadece Koruma Modu, kullanıcı
// onaylayıp açarsa, son konumu araclar/korumaSunucu.js ile sunucuya gönderir.)
// Profil (acil durum kartı ve acil kişiler), Hazırlık Listesi işaretleri, Aile Afet Planı,
// yakındaki telefonlarla yazışılan mesajlar, güvenli noktalar ve inmiş harita bölgelerinin listesi buradan kaydedilir.

import AsyncStorage from '@react-native-async-storage/async-storage';

// Kayıt anahtarları (dolaptaki çekmecelerin etiketleri gibi düşünebilirsin)
const ACIL_KISILER_ANAHTARI = 'acilKisiler'; // "Konumumu Gönder" SMS'i de bu çekmeceden okur
const ACIL_KART_ANAHTARI = 'acilKart';
const HAZIRLIK_ISARETLERI_ANAHTARI = 'hazirlikIsaretleri';
const AILE_PLANI_ANAHTARI = 'ailePlani';
const YAKIN_MESAJLAR_ANAHTARI = 'yakinMesajlar';
const GUVENLI_NOKTALAR_ANAHTARI = 'guvenliNoktalar';
const HARITA_BOLGELERI_ANAHTARI = 'haritaBolgeleri';
const KORUMA_AYARLARI_ANAHTARI = 'korumaAyarlari';
const KORUMA_SON_KONUM_ANAHTARI = 'korumaSonKonum';
const KORUMA_DURUMU_ANAHTARI = 'korumaDurumu';
const EN_FAZLA_SAKLANAN_MESAJ = 200; // Telefon dolmasın diye en yeni 200 mesaj saklanır
export const EN_FAZLA_GUVENLI_NOKTA = 10; // Pusula listesi kalabalıklaşmasın

// Güvenli nokta türleri. Her türün ekranda ayrı ikonu var.
// tur alanı bu id'lerden biri olur: "ev" | "bulusma" | "toplanma" | "diger"
export const NOKTA_TURLERI = [
  { id: 'ev', ad: 'Ev', ikon: 'home' },
  { id: 'bulusma', ad: 'Buluşma noktası', ikon: 'account-group' },
  { id: 'toplanma', ad: 'Toplanma alanı', ikon: 'tent' },
  { id: 'diger', ad: 'Diğer', ikon: 'map-marker' },
];

// Bilinmeyen bir tür gelirse "Diğer"e düşer; ekran çökmez
export function noktaTurunuBul(tur) {
  const bulunan = NOKTA_TURLERI.find((kayit) => kayit.id === tur);
  if (bulunan) {
    return bulunan;
  }
  return NOKTA_TURLERI[NOKTA_TURLERI.length - 1];
}

// Genel okuma: anahtardaki kaydı okur. Kayıt yoksa ya da okunamazsa "varsayilan" döner.
async function oku(anahtar, varsayilan) {
  try {
    const kayit = await AsyncStorage.getItem(anahtar);
    if (kayit === null) {
      return varsayilan;
    }
    return JSON.parse(kayit);
  } catch (hata) {
    return varsayilan;
  }
}

// Genel kaydetme: değeri yazıya (JSON) çevirip anahtara kaydeder
async function kaydet(anahtar, deger) {
  await AsyncStorage.setItem(anahtar, JSON.stringify(deger));
}

// --- Acil kişiler. Biçim: [{ ad: 'Annem', telefon: '05xx...' }, ...] ---
export async function acilKisileriOku() {
  return oku(ACIL_KISILER_ANAHTARI, []);
}
export async function acilKisileriKaydet(kisiler) {
  await kaydet(ACIL_KISILER_ANAHTARI, kisiler);
}

// --- Acil durum kartı. Biçim: { adSoyad, dogumYili, kanGrubu, alerjiler, kronikHastaliklar, ilaclar } ---
export async function acilKartiOku() {
  return oku(ACIL_KART_ANAHTARI, {});
}
export async function acilKartiKaydet(kart) {
  await kaydet(ACIL_KART_ANAHTARI, kart);
}

// --- Hazırlık listesi işaretleri. Biçim: { 'su': true, 'el-feneri': true, ... } ---
export async function hazirlikIsaretleriniOku() {
  return oku(HAZIRLIK_ISARETLERI_ANAHTARI, {});
}
export async function hazirlikIsaretleriniKaydet(isaretler) {
  await kaydet(HAZIRLIK_ISARETLERI_ANAHTARI, isaretler);
}

// --- Aile afet planı. Biçim: { mahalleDisiBulusma, mahalleIciBulusma, irtibatAdi, irtibatTelefonu, not } ---
export async function ailePlaniniOku() {
  return oku(AILE_PLANI_ANAHTARI, {});
}
export async function ailePlaniniKaydet(plan) {
  await kaydet(AILE_PLANI_ANAHTARI, plan);
}

// --- Yakındakilere Mesaj ekranındaki mesajlar ---
// Biçim: [{ id, gonderen, metin, zaman, sekmeSayisi, benimMi, ulasilanKisi }, ...] (eskiden yeniye)
export async function yakinMesajlariOku() {
  return oku(YAKIN_MESAJLAR_ANAHTARI, []);
}
export async function yakinMesajlariKaydet(mesajlar) {
  await kaydet(YAKIN_MESAJLAR_ANAHTARI, mesajlar.slice(-EN_FAZLA_SAKLANAN_MESAJ));
}

// --- Koruma Modu ---
// Üç ayrı çekmece var: ayarları sadece ekranlar, son konumu ve durumu arka plan görevi yazar.
// Böylece görev, tam o sırada kapatılan Koruma Modu'nu yanlışlıkla yeniden "açık" yapamaz.

// Biçim: { acik, cihazAnahtari (gizli), paylasimKodu, onayZamani }. Kayıt yoksa Koruma Modu KAPALIDIR.
export async function korumaAyarlariniOku() {
  return oku(KORUMA_AYARLARI_ANAHTARI, { acik: false });
}
export async function korumaAyarlariniKaydet(ayarlar) {
  await kaydet(KORUMA_AYARLARI_ANAHTARI, ayarlar);
}
// Biçim: { enlem, boylam, dogruluk, pil, konumZamani, gonderildi } ya da null
export async function korumaSonKonumuOku() {
  return oku(KORUMA_SON_KONUM_ANAHTARI, null);
}
export async function korumaSonKonumuKaydet(konum) {
  await kaydet(KORUMA_SON_KONUM_ANAHTARI, konum);
}
// Son gönderme denemesinin sonucu. Biçim: { zaman, basarili, neden, mesaj } ya da null
export async function korumaDurumuOku() {
  return oku(KORUMA_DURUMU_ANAHTARI, null);
}
export async function korumaDurumuKaydet(durum) {
  await kaydet(KORUMA_DURUMU_ANAHTARI, durum);
}

// --- Güvenli noktalar (Güvenli Noktaya Git) ---
// Biçim: [{ id, ad, tur, enlem, boylam, kayitZamani }, ...]
// enlem = kuzey-güney (latitude), boylam = doğu-batı (longitude). İkisi de sayıdır.
export async function guvenliNoktalariOku() {
  const liste = await oku(GUVENLI_NOKTALAR_ANAHTARI, []);
  if (!Array.isArray(liste)) {
    return [];
  }
  // Bozuk kayıtlar okun çizmesini bozmasın diye eksik olanları atlarız
  return liste.filter((nokta) => {
    return nokta && Number.isFinite(Number(nokta.enlem)) && Number.isFinite(Number(nokta.boylam));
  });
}

// Yeni nokta ekler. Liste 10'u geçtiyse eklemez.
// Sonuç: { basarili, mesaj, noktalar, nokta }
export async function guvenliNoktaEkle({ ad, tur, enlem, boylam }) {
  const liste = await guvenliNoktalariOku();
  if (liste.length >= EN_FAZLA_GUVENLI_NOKTA) {
    return {
      basarili: false,
      mesaj: 'En fazla 10 nokta kaydedebilirsin. Yeni eklemek için birini sil.',
      noktalar: liste,
    };
  }

  const enlemSayi = Number(enlem);
  const boylamSayi = Number(boylam);
  if (!Number.isFinite(enlemSayi) || !Number.isFinite(boylamSayi)) {
    return { basarili: false, mesaj: 'Konum sayısı okunamadı. Tekrar dene.', noktalar: liste };
  }

  const temizAd = (ad || '').trim();
  const yeniNokta = {
    id: 'nokta-' + Date.now(),
    ad: temizAd !== '' ? temizAd : 'İsimsiz nokta',
    tur: noktaTurunuBul(tur).id,
    enlem: enlemSayi,
    boylam: boylamSayi,
    kayitZamani: Date.now(),
  };

  // En yeni nokta listenin en üstünde görünsün
  const yeniListe = [yeniNokta, ...liste];
  await kaydet(GUVENLI_NOKTALAR_ANAHTARI, yeniListe);
  return { basarili: true, mesaj: 'Nokta kaydedildi.', noktalar: yeniListe, nokta: yeniNokta };
}

// id'si verilen noktayı siler, kalan listeyi döndürür
export async function guvenliNoktaSil(id) {
  const liste = await guvenliNoktalariOku();
  const yeniListe = liste.filter((nokta) => nokta.id !== id);
  await kaydet(GUVENLI_NOKTALAR_ANAHTARI, yeniListe);
  return yeniListe;
}

// --- Çevrimdışı Harita: inmiş bölgelerin listesi (haritanın kendisini MapLibre kütüphanesi saklar) ---
// Biçim: [{ id, kutu: { bati, guney, dogu, kuzey }, merkez: { enlem, boylam }, zaman, boyut }, ...]
export async function haritaBolgeleriniOku() {
  const liste = await oku(HARITA_BOLGELERI_ANAHTARI, []);
  return Array.isArray(liste) ? liste : [];
}
export async function haritaBolgeleriniKaydet(bolgeler) {
  await kaydet(HARITA_BOLGELERI_ANAHTARI, bolgeler);
}
