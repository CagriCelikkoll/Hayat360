// Bu betik ham senaryo çizimlerini küçültür. Uygulamanın parçası değildir.
// gorseller-ham/ içindeki her JPG'yi 1080 piksel genişliğe indirir ve
// assets/gorseller/senaryolar/<senaryo-kimligi>.jpg olarak kaydeder.
// Çalıştırma: node betikler/gorselleri-kucult.js
// Var olan dosyayı atlar. Yeniden üretmek için o dosyayı silip betiği tekrar çalıştır.

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const projeKlasoru = path.join(__dirname, '..');
const hamKlasor = path.join(projeKlasoru, 'gorseller-ham');
const hedefKlasor = path.join(projeKlasoru, 'assets', 'gorseller', 'senaryolar');

const HEDEF_GENISLIK = 1080;
const HEDEF_YUKSEKLIK = Math.round(HEDEF_GENISLIK * 9 / 16); // 16:9 kadraj
const BASLANGIC_KALITE = 75;
const HEDEF_BAYT = 150 * 1024; // Dosya başına 150 KB altı

// Bu kimliklerde düz arka plan kenarları kırpılır, çizim 16:9 kadrajı doldurur.
// Uygulamak için senaryo kimliğini listeye ekle (ör. 'sel'). Sonra eski jpg'yi sil.
const kirpilacaklar = ['deprem', 'iletisim-kesintisi'];

// veri/senaryolar/*.js dosyalarındaki id: '...' satırlarını okur.
// index.js sadece listeleri birleştirir, senaryo kimliği tutmaz.
function senaryoKimlikleriniOku() {
  const klasor = path.join(projeKlasoru, 'veri', 'senaryolar');
  const kimlikler = [];
  const dosyalar = fs.readdirSync(klasor);

  for (const dosya of dosyalar) {
    if (dosya === 'index.js' || !dosya.endsWith('.js')) {
      continue;
    }
    const metin = fs.readFileSync(path.join(klasor, dosya), 'utf8');
    const bulunanlar = metin.matchAll(/id:\s*'([^']+)'/g);
    for (const bulunan of bulunanlar) {
      kimlikler.push(bulunan[1]);
    }
  }

  return kimlikler;
}

// Ham dosya adını bir senaryo kimliğine bağlar.
// 1) Ad, kimlikle birebir aynıysa onu kullan (deprem.jpg -> deprem).
// 2) Değilse, bu adı içinde taşıyan tek bir kimlik varsa onu kullan
//    (enkaz.jpg -> enkaz-altinda-kalma).
// Birden fazla aday veya hiç aday yoksa eşleşme yok sayılır.
function kimlikBul(dosyaAdi, kimlikler) {
  const ad = path.basename(dosyaAdi, path.extname(dosyaAdi)).toLowerCase();

  if (kimlikler.includes(ad)) {
    return { kimlik: ad, nasil: 'birebir' };
  }

  const adaylar = kimlikler.filter((kimlik) => kimlik.includes(ad));
  if (adaylar.length === 1) {
    return { kimlik: adaylar[0], nasil: 'adindan' };
  }

  return { kimlik: null, adaylar: adaylar };
}

// Sol üst köşenin rengi. Kırpınca açılan boşluğu bu renkle doldururuz.
async function koseRenginiOku(kaynak) {
  const piksel = await sharp(kaynak)
    .extract({ left: 0, top: 0, width: 1, height: 1 })
    .raw()
    .toBuffer();
  return { r: piksel[0], g: piksel[1], b: piksel[2] };
}

// Düz kenarları at (sharp trim), sonra çizimi 16:9 kutuya en büyük hâliyle koy.
// Çizim kadrajın uzun kenarına değer, figür kesilmez. Eksik kalan şerit arka planla tamamlanır.
async function kirpilmisTuval(kaynak) {
  const renk = await koseRenginiOku(kaynak);
  const kirpilmis = await sharp(kaynak).trim().toBuffer();
  return { kirpilmis: kirpilmis, renk: renk };
}

// 1080 px genişlik, kalite 75. 150 KB'ı aşarsa kaliteyi 5'er düşür.
// kirp true ise önce düz kenarlar atılır.
async function kucult(kaynak, kirp) {
  const tuval = kirp ? await kirpilmisTuval(kaynak) : null;
  let kalite = BASLANGIC_KALITE;
  let tampon = null;

  while (kalite >= 40) {
    let islem;
    if (tuval) {
      islem = sharp(tuval.kirpilmis).resize(HEDEF_GENISLIK, HEDEF_YUKSEKLIK, {
        fit: 'contain', // Çizim kadrajın içine sığsın, en uzun kenar kadraja değsin
        background: tuval.renk,
      });
    } else {
      islem = sharp(kaynak).resize({ width: HEDEF_GENISLIK, withoutEnlargement: true });
    }

    tampon = await islem.jpeg({ quality: kalite, mozjpeg: true }).toBuffer();

    if (tampon.length <= HEDEF_BAYT) {
      break;
    }
    kalite -= 5;
  }

  return { tampon: tampon, kalite: kalite, kirpildi: kirp };
}

function kbYaz(bayt) {
  return Math.round(bayt / 1024) + ' KB';
}

async function calistir() {
  if (!fs.existsSync(hamKlasor)) {
    console.log('gorseller-ham/ klasörü yok. Küçültülecek görsel bulunamadı.');
    return;
  }

  const kimlikler = senaryoKimlikleriniOku();
  const hamDosyalar = fs.readdirSync(hamKlasor).filter((dosya) => {
    return dosya.toLowerCase().endsWith('.jpg') || dosya.toLowerCase().endsWith('.jpeg');
  });

  if (hamDosyalar.length === 0) {
    console.log('gorseller-ham/ içinde JPG yok.');
    return;
  }

  fs.mkdirSync(hedefKlasor, { recursive: true });

  const atlananlar = [];
  const yazilanlar = [];
  const eslesmeyenler = [];
  // Aynı kimliğe bu turda ikinci bir ham dosya denk gelirse üzerine yazmayalım
  const buTurdaGorulenler = {};

  for (const dosya of hamDosyalar) {
    const kaynak = path.join(hamKlasor, dosya);
    const eslesme = kimlikBul(dosya, kimlikler);

    if (!eslesme.kimlik) {
      eslesmeyenler.push({ dosya: dosya, adaylar: eslesme.adaylar });
      continue;
    }

    const hedef = path.join(hedefKlasor, eslesme.kimlik + '.jpg');

    if (buTurdaGorulenler[eslesme.kimlik]) {
      eslesmeyenler.push({
        dosya: dosya,
        adaylar: [eslesme.kimlik + ' (bu turda ' + buTurdaGorulenler[eslesme.kimlik] + ' ile doldu)'],
      });
      continue;
    }
    buTurdaGorulenler[eslesme.kimlik] = dosya;

    // Daha önce küçültülmüş dosya varsa yeniden üretme
    if (fs.existsSync(hedef)) {
      atlananlar.push(dosya + ' -> ' + eslesme.kimlik + '.jpg');
      continue;
    }

    const kirp = kirpilacaklar.includes(eslesme.kimlik);
    const sonuc = await kucult(kaynak, kirp);
    fs.writeFileSync(hedef, sonuc.tampon);

    const nasil = eslesme.nasil === 'birebir' ? 'birebir' : 'adından';
    yazilanlar.push({
      dosya: dosya,
      kimlik: eslesme.kimlik,
      nasil: nasil,
      kalite: sonuc.kalite,
      bayt: sonuc.tampon.length,
      kirpildi: sonuc.kirpildi,
    });

    if (sonuc.tampon.length > HEDEF_BAYT) {
      console.log('UYARI: ' + eslesme.kimlik + '.jpg 150 KB altına inemedi (' + kbYaz(sonuc.tampon.length) + ').');
    }
  }

  console.log('Küçültülenler (' + yazilanlar.length + '):');
  if (yazilanlar.length === 0) {
    console.log('  (yok)');
  }
  for (const satir of yazilanlar) {
    const kirpYazisi = satir.kirpildi ? ', kırpıldı' : '';
    console.log(
      '  ' + satir.dosya + ' -> ' + satir.kimlik + '.jpg (' + satir.nasil +
      ', kalite ' + satir.kalite + ', ' + kbYaz(satir.bayt) + kirpYazisi + ')'
    );
  }

  console.log('Atlananlar, dosya zaten vardı (' + atlananlar.length + '):');
  if (atlananlar.length === 0) {
    console.log('  (yok)');
  }
  for (const satir of atlananlar) {
    console.log('  ' + satir);
  }

  console.log('Eşleşmeyenler (' + eslesmeyenler.length + '):');
  if (eslesmeyenler.length === 0) {
    console.log('  (yok)');
  }
  for (const satir of eslesmeyenler) {
    const adayYazi = satir.adaylar.length === 0 ? 'aday yok' : satir.adaylar.join(', ');
    console.log('  ' + satir.dosya + ' — ' + adayYazi);
  }

  if (yazilanlar.length > 0) {
    console.log('');
    console.log('Yeni dosyayı ekranda göstermek için veri/gorseller.js içine tek satır ekle:');
    for (const satir of yazilanlar) {
      // Kimlikte tire varsa JavaScript anahtarı tırnak ister (enkaz-altinda-kalma)
      const anahtar = satir.kimlik.includes('-') ? "'" + satir.kimlik + "'" : satir.kimlik;
      console.log("  " + anahtar + ": require('../assets/gorseller/senaryolar/" + satir.kimlik + ".jpg'),");
    }
  }
}

calistir().catch((hata) => {
  console.error(hata);
  process.exit(1);
});
