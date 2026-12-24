// Bu dosya Çevrimdışı Harita'nın hesaplarını yapar: 20x20 km'lik kutu, kutudaki karo sayısı, tahmini boyut.
// Harita "karo" denen küçük karelerden oluşur. Her yakınlaştırma düzeyinde (zoom) kareler ikiye bölünür:
// zoom 14'te bir karo Türkiye'de yaklaşık 2 km genişliğindedir. İnternet kullanmaz, sadece hesap yapar.

export const KUTU_KENARI_KM = 20; // İndirilen alan: konumun çevresinde 20 km x 20 km
export const EN_KUCUK_ZOOM = 9; // En uzak görünüm
export const EN_BUYUK_ZOOM = 14; // En ayrıntılı karo; daha yakına girince harita bunu büyüterek çizer

// Harita servisinin (OpenFreeMap) kuralı: bir indirme en fazla 3.000 karo ve 50 MB olabilir
export const EN_FAZLA_KARO = 3000;
export const EN_FAZLA_MB = 50;

// Tahmin için güvenli tarafta kalan sayılar. En yoğun yer olan İstanbul'da karo ortalaması 76 KB ölçüldü.
const KARO_BASINA_KB = 100;
const YAZI_TIPI_MB = 5; // Haritadaki yazıların harf çizimleri

const BIR_ENLEM_DERECESI_KM = 111.32; // Enlemde 1 derece her yerde yaklaşık bu kadardır

// Konumun çevresindeki kutunun kenarlarını bulur
export function kutuHesapla(enlem, boylam) {
  const yarimKenar = KUTU_KENARI_KM / 2;
  const enlemPayi = yarimKenar / BIR_ENLEM_DERECESI_KM;
  // Boylam çizgileri kutuplara doğru birbirine yaklaşır; bu yüzden enlemin kosinüsüyle çarpılır
  const birBoylamDerecesiKm = BIR_ENLEM_DERECESI_KM * Math.cos((enlem * Math.PI) / 180);
  const boylamPayi = yarimKenar / birBoylamDerecesiKm;
  return {
    bati: boylam - boylamPayi,
    guney: enlem - enlemPayi,
    dogu: boylam + boylamPayi,
    kuzey: enlem + enlemPayi,
  };
}

// Verilen yer kutunun içinde mi?
export function kutuIcindeMi(kutu, yer) {
  return (
    yer.enlem >= kutu.guney && yer.enlem <= kutu.kuzey &&
    yer.boylam >= kutu.bati && yer.boylam <= kutu.dogu
  );
}

// Boylamın, o zoom düzeyinde soldan kaçıncı karoya düştüğü
function karoSutunu(boylam, zoom) {
  return Math.floor(((boylam + 180) / 360) * Math.pow(2, zoom));
}

// Enlemin, o zoom düzeyinde yukarıdan kaçıncı karoya düştüğü (web haritalarının ortak formülü: Mercator)
function karoSatiri(enlem, zoom) {
  const radyan = (enlem * Math.PI) / 180;
  const mercator = Math.log(Math.tan(radyan) + 1 / Math.cos(radyan));
  return Math.floor(((1 - mercator / Math.PI) / 2) * Math.pow(2, zoom));
}

// Kutuyu kaplamak için gereken toplam karo sayısı (bütün zoom düzeyleri)
export function karoSayisi(kutu) {
  let toplam = 0;
  for (let zoom = EN_KUCUK_ZOOM; zoom <= EN_BUYUK_ZOOM; zoom++) {
    const sutunSayisi = karoSutunu(kutu.dogu, zoom) - karoSutunu(kutu.bati, zoom) + 1;
    const satirSayisi = karoSatiri(kutu.guney, zoom) - karoSatiri(kutu.kuzey, zoom) + 1;
    toplam = toplam + sutunSayisi * satirSayisi;
  }
  return toplam;
}

// İndirmeden ÖNCEKİ sınır denetimi. Sonuç: { uygun, karo, tahminiMb }
export function sinirKontrolu(kutu) {
  const karo = karoSayisi(kutu);
  const tahminiMb = (karo * KARO_BASINA_KB) / 1024 + YAZI_TIPI_MB;
  return {
    uygun: karo <= EN_FAZLA_KARO && tahminiMb <= EN_FAZLA_MB,
    karo: karo,
    tahminiMb: tahminiMb,
  };
}

// 12897485 bayt -> "12,3 MB"
export function boyutYazisi(bayt) {
  return (bayt / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';
}
