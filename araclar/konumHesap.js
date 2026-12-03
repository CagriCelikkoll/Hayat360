// Bu dosya iki GPS noktası arasındaki mesafeyi ve yönü hesaplar.
// Harita çizmez, internet istemez: sadece enlem ve boylam sayılarıyla çalışır.
// Güvenli Noktaya Git ekranındaki ok ve "340 m / kuzeydoğu" yazısı buradan gelir.
// Jüriye anlatırken: GPS bize "neredeyim" der, bu dosya "hedef ne kadar uzakta ve hangi yönde" der.

// Dünya'nın ortalama yarıçapı. Dünya tam küre olmadığı için sonuç birkaç yüzde yanılabilir;
// afet anında "350 km" ile "352 km" arasındaki fark yolu bulmayı değiştirmez.
const DUNYA_YARICAPI_KM = 6371;

// JavaScript'teki sin ve cos, derece değil radyan ister.
// 180 derece = π radyan. Örnek: 90 derece = π/2.
function dereceyiRadyana(derece) {
  return (derece * Math.PI) / 180;
}

// İki nokta arasındaki kuş uçuşu mesafe, metre cinsinden (haversine formülü).
//
// Neden düz çıkarım yetmez? Enlem ve boylam bir düzlemdeki x, y değildir;
// bunlar bir kürenin üzerindeki açılardır. İstanbul ile Ankara arasını
// "enlem farkı kare + boylam farkı kare" diye hesaplarsak küreyi yok saymış oluruz.
//
// Formülün yaptığı iş, üç adımda anlatılabilir:
// 1) İki noktanın enlem ve boylam farkını al.
// 2) Bu farkları kürenin üzerindeki bir "yay" uzunluğuna çevir.
//    a = sin²(Δenlem / 2) + cos(enlem1) · cos(enlem2) · sin²(Δboylam / 2)
//    Buradaki "a", iki nokta arasındaki açının yarısının sinüsünün karesidir.
// 3) Yay uzunluğu = yarıçap × merkez açı.
//    Merkez açıyı (c) bulmak için: c = 2 · atan2(√a, √(1 − a))
//    Mesafe = 6371 km × c. Sonra metreye çevirmek için 1000 ile çarpıyoruz.
//
// Aynı noktaysa a = 0, mesafe = 0 çıkar.
export function mesafeMetre(enlem1, boylam1, enlem2, boylam2) {
  const lat1 = dereceyiRadyana(Number(enlem1));
  const lat2 = dereceyiRadyana(Number(enlem2));
  const enlemFarki = lat2 - lat1;
  const boylamFarki = dereceyiRadyana(Number(boylam2) - Number(boylam1));

  const a =
    Math.sin(enlemFarki / 2) * Math.sin(enlemFarki / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(boylamFarki / 2) * Math.sin(boylamFarki / 2);

  const merkezAci = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return DUNYA_YARICAPI_KM * merkezAci * 1000;
}

// Bulunduğum yerden hedefe bakınca, kuzeyden saat yönünde kaç derece dönmek gerekir?
// 0° = kuzey, 90° = doğu, 180° = güney, 270° = batı.
//
// Bu açıya "bearing" denir. Yine küre üzerinde hesaplanır:
//   y = sin(Δboylam) · cos(enlem2)
//   x = cos(enlem1) · sin(enlem2) − sin(enlem1) · cos(enlem2) · cos(Δboylam)
//   açı = atan2(y, x)
// atan2, hem açıyı hem de hangi çeyrekte olduğunu (doğu mu batı mı) birlikte verir.
// Sonuç -180 ile 180 arasında gelebilir; biz 0–360 aralığına çeviririz.
export function yonAcisi(enlem1, boylam1, enlem2, boylam2) {
  const lat1 = dereceyiRadyana(Number(enlem1));
  const lat2 = dereceyiRadyana(Number(enlem2));
  const boylamFarki = dereceyiRadyana(Number(boylam2) - Number(boylam1));

  const y = Math.sin(boylamFarki) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(boylamFarki);

  const derece = (Math.atan2(y, x) * 180) / Math.PI;
  return (derece + 360) % 360;
}

// 8 yön. Her dilim 45 derecedir ve dilimin ortası o yönün adıdır.
// Örnek: kuzey, 337,5° ile 22,5° arasını kapsar (0°'nin iki yanı).
const YON_KELIMELERI = [
  'kuzey',
  'kuzeydoğu',
  'doğu',
  'güneydoğu',
  'güney',
  'güneybatı',
  'batı',
  'kuzeybatı',
];

// Açıyı (0–360) "kuzey", "kuzeydoğu" gibi bir kelimeye çevirir.
export function yonKelimesi(aci) {
  const duzAci = ((Number(aci) % 360) + 360) % 360; // Negatif açı gelse de 0–360'a çek
  const sira = Math.round(duzAci / 45) % 8;
  return YON_KELIMELERI[sira];
}

// Okun ekranda kaç derece döneceği.
// Hedefin açısı 40°, telefonun baktığı yön 10° ise ok 30° sağa döner.
// İkisi eşitse sonuç 0'dır: ok yukarı bakar, yani "dümdüz git".
export function aciFarki(hedefAci, telefonAci) {
  let fark = Number(hedefAci) - Number(telefonAci);
  while (fark > 180) {
    fark = fark - 360;
  }
  while (fark < -180) {
    fark = fark + 360;
  }
  return fark;
}

// Metreyi ekranda okunacak yazıya çevirir.
// 15 metreden yakınsa "Vardın!", 1 kilometreden kısaysa "340 m", uzağı "1,2 km".
export function mesafeYazisi(metre) {
  if (metre < 15) {
    return 'Vardın!';
  }
  if (metre < 1000) {
    return Math.round(metre) + ' m';
  }
  const km = metre / 1000;
  if (km < 10) {
    // Türkçe'de ondalık ayırıcı virgüldür: 1.2 değil "1,2 km"
    return km.toFixed(1).replace('.', ',') + ' km';
  }
  return Math.round(km) + ' km';
}

// Bir mesaj metninin içinde GPS koordinatı var mı diye bakar.
// SOS mesajları "Konumum: 41.008200, 28.978400" ve harita bağlantısı içerir.
// Bulursa { enlem, boylam } döner, yoksa null.
export function metindenKonumOku(metin) {
  if (!metin) {
    return null;
  }

  // Önce harita bağlantısındaki ?q=enlem,boylam kalıbı
  const harita = String(metin).match(/[?&]q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (harita) {
    return { enlem: Number(harita[1]), boylam: Number(harita[2]) };
  }

  // Yoksa metindeki "41.008200, 28.978400" gibi ilk sayı çifti
  const yazi = String(metin).match(/(-?\d{1,3}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/);
  if (!yazi) {
    return null;
  }
  const enlem = Number(yazi[1]);
  const boylam = Number(yazi[2]);
  // Enlem -90..90, boylam -180..180 dışında bir sayı koordinat değildir
  if (enlem < -90 || enlem > 90 || boylam < -180 || boylam > 180) {
    return null;
  }
  return { enlem, boylam };
}
