// Bu betik referans/yeni-konular/yeni-konular.json dosyasındaki konuları uygulamanın veri dosyalarına aktarır.
// Metinleri değiştirmez; sadece alan adlarını bizimkilere çevirir. Uygulamanın parçası değildir.
// İkinci kez çalıştırılırsa daha önce eklenen konulara dokunmaz, sadece eksik olanı ekler.
// Çalıştırma: node betikler/konulari-aktar.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projeKlasoru = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsonYolu = path.join(projeKlasoru, 'referans', 'yeni-konular', 'yeni-konular.json');
const senaryoKlasoru = path.join(projeKlasoru, 'veri', 'senaryolar');
const rehber112Yolu = path.join(projeKlasoru, 'veri', 'rehber112.js');
const kontrolListesiYolu = path.join(projeKlasoru, 'KONTROL_LISTESI.md');

// JSON'daki kategori adı -> bizdeki kategori kimliği (kimlik aynı zamanda dosya adıdır)
const kategoriKimlikleri = {
  'Doğal Afetler': 'dogal-afetler',
  'İnsan Kaynaklı': 'insan-kaynakli',
  Kurtarma: 'kurtarma',
  Sağlık: 'saglik',
  'Doğa Şartları': 'doga-sartlari',
  Teknolojik: 'teknolojik',
  Barınma: 'barinma',
};

// ---------------- Yardımcı fonksiyonlar ----------------

// Bir veri dosyasını okur; dosya henüz yoksa boş içerik döndürür
async function veriDosyasiniOku(dosyaYolu) {
  if (!fs.existsSync(dosyaYolu)) {
    return { default: [], oncesiSekmeleri: {} };
  }
  return import(pathToFileURL(dosyaYolu).href);
}

// JSON'daki bir sekmeyi bizim alan adlarımıza çevirir (tek fark: kacinilacaklar -> kacinilmasiGerekenler)
function sekmeyiCevir(sekme) {
  return {
    baslik: sekme.baslik,
    ozet: sekme.ozet,
    yapilacaklar: sekme.yapilacaklar,
    guvenliIpuclari: sekme.guvenliIpuclari,
    kacinilmasiGerekenler: sekme.kacinilacaklar,
    ozelDurum: sekme.ozelDurum,
    kaynak: sekme.kaynak,
    kontrolEdilecek: true, // Uzman kontrol edene kadar ekranda "Taslak" etiketi çıksın
  };
}

// Bir metni JavaScript dosyasına tek tırnak içinde yazılacak hâle getirir
function tirnakla(metin) {
  return "'" + metin.replaceAll('\\', '\\\\').replaceAll("'", "\\'").replaceAll('\n', '\\n') + "'";
}

// Bir değeri (yazı, liste, nesne) girintili JavaScript metnine çevirir
function koduYaz(deger, girinti) {
  if (typeof deger === 'string') {
    return tirnakla(deger);
  }
  if (deger === null || typeof deger !== 'object') {
    return String(deger); // true, false, null
  }

  const icGirinti = girinti + '  ';
  if (Array.isArray(deger)) {
    if (deger.length === 0) {
      return '[]';
    }
    // Kısa ipuçları tek satırda dursun, geri kalan her öğe kendi satırında
    if (typeof deger[0] === 'string') {
      return '[' + deger.map(tirnakla).join(', ') + ']';
    }
    const satirlar = deger.map((oge) => icGirinti + koduYaz(oge, icGirinti) + ',\n');
    return '[\n' + satirlar.join('') + girinti + ']';
  }

  const alanlar = Object.entries(deger);
  if (alanlar.length === 0) {
    return '{}';
  }
  const satirlar = alanlar.map(([ad, icerik]) => {
    const alanAdi = /^[a-zA-Z]+$/.test(ad) ? ad : tirnakla(ad); // Tireli kimlikler tırnak ister
    return icGirinti + alanAdi + ': ' + koduYaz(icerik, icGirinti) + ',\n';
  });
  return '{\n' + satirlar.join('') + girinti + '}';
}

// Kategorinin ikinci veri dosyasının (ör. dogal-afetler-yeni.js) tam metnini hazırlar
function dosyaMetni(kategoriId, yeniSenaryolar, oncesiSekmeleri) {
  return `// Bu dosya "${kategoriId}" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = ${koduYaz(yeniSenaryolar, '')};

// ${kategoriId}.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = ${koduYaz(oncesiSekmeleri, '')};

export default yeniSenaryolar;
`;
}

// Kontrol listesine yazılacak bir konunun metnini hazırlar
function kontrolMetni(konu, ekrandakiAd, sekmeler) {
  let metin = `\n#### ${ekrandakiAd}\n\n- **Eklenen sekmeler:** ${sekmeler}\n- **Kaynaklar:**\n`;
  for (const kaynak of konu.kaynaklar) {
    metin += `  - [${kaynak.ad}](${kaynak.adres})\n`;
  }
  return metin;
}

// ---------------- 1) Oku ----------------

const json = JSON.parse(fs.readFileSync(jsonYolu, 'utf8'));

// Her kategorinin eski dosyasını ve (varsa) daha önce üretilmiş ikinci dosyasını oku
const kategoriler = {};
const eskiSenaryolar = [];
const kullanilanKimlikler = new Set();
for (const kategoriId of Object.values(kategoriKimlikleri)) {
  const eski = await veriDosyasiniOku(path.join(senaryoKlasoru, `${kategoriId}.js`));
  const yeniYol = path.join(senaryoKlasoru, `${kategoriId}-yeni.js`);
  const yeni = await veriDosyasiniOku(yeniYol);

  eskiSenaryolar.push(...eski.default);
  kategoriler[kategoriId] = {
    yol: yeniYol,
    yeniSenaryolar: [...yeni.default],
    oncesiSekmeleri: { ...yeni.oncesiSekmeleri },
    degistiMi: !fs.existsSync(yeniYol),
    kontrolMetni: '',
  };
  for (const senaryo of [...eski.default, ...yeni.default]) {
    kullanilanKimlikler.add(senaryo.id);
  }
}

// ---------------- 2) Konuları yerleştir ----------------

let eklenenSenaryo = 0;
let eklenenOncesi = 0;
let atlanan = 0;
const sorunlar = [];

for (const konu of json.konular) {
  if (konu.uygulamadakiKarsiligi) {
    // Uygulamada zaten var: sadece "Öncesi" sekmesini ekle. Karşılığını adıyla bul, tahmin etme.
    const senaryo = eskiSenaryolar.find((s) => s.ad === konu.uygulamadakiKarsiligi);
    if (!senaryo) {
      sorunlar.push(`${konu.ad}: "${konu.uygulamadakiKarsiligi}" adında senaryo bulunamadı.`);
      continue;
    }
    const kategori = kategoriler[senaryo.kategori];
    if (kategori.oncesiSekmeleri[senaryo.id]) {
      atlanan = atlanan + 1;
      continue;
    }
    kategori.oncesiSekmeleri[senaryo.id] = sekmeyiCevir(konu.oncesi);
    kategori.kontrolMetni += kontrolMetni(konu, senaryo.ad, 'Öncesi');
    kategori.degistiMi = true;
    eklenenOncesi = eklenenOncesi + 1;
    continue;
  }

  // Yeni senaryo: üç sekmesiyle birlikte ekle
  const kategoriId = kategoriKimlikleri[konu.kategori];
  if (!kategoriId) {
    sorunlar.push(`${konu.ad}: "${konu.kategori}" kategorisi tanınmadı.`);
    continue;
  }
  const kategori = kategoriler[kategoriId];
  if (kategori.yeniSenaryolar.some((s) => s.id === konu.id)) {
    atlanan = atlanan + 1;
    continue;
  }
  if (kullanilanKimlikler.has(konu.id)) {
    sorunlar.push(`${konu.ad}: "${konu.id}" kimliği başka bir senaryoda kullanılıyor.`);
    continue;
  }
  kullanilanKimlikler.add(konu.id);
  kategori.yeniSenaryolar.push({
    id: konu.id,
    kategori: kategoriId,
    ad: konu.ad,
    ikon: konu.ikon,
    oncesi: sekmeyiCevir(konu.oncesi),
    durumAni: sekmeyiCevir(konu.durumAni),
    sonrasi: sekmeyiCevir(konu.sonrasi),
  });
  kategori.kontrolMetni += kontrolMetni(konu, konu.ad, 'Öncesi, Durum Anı, Sonrası');
  kategori.degistiMi = true;
  eklenenSenaryo = eklenenSenaryo + 1;
}

// ---------------- 3) Yaz ----------------

// Kategori dosyaları (değişmeyen dosyaya hiç dokunma; elle yapılan düzeltmeler korunur)
for (const [kategoriId, kategori] of Object.entries(kategoriler)) {
  if (kategori.degistiMi) {
    fs.writeFileSync(kategori.yol, dosyaMetni(kategoriId, kategori.yeniSenaryolar, kategori.oncesiSekmeleri));
  }
}

// "112'ye ne söylemelisin?" kartı
if (!fs.existsSync(rehber112Yolu)) {
  const kart = {
    id: json.rehber112.id,
    baslik: json.rehber112.baslik,
    ikon: 'phone-in-talk-outline',
    kontrolEdilecek: true,
    maddeler: json.rehber112.maddeler,
  };
  const metin = `// Bu dosya Rehber'deki "112'ye ne söylemelisin?" kartının metnidir.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Uzman kontrol edene kadar "Taslak" etiketiyle görünür (KONTROL_LISTESI.md).

const rehber112 = ${koduYaz(kart, '')};

export default rehber112;
`;
  fs.writeFileSync(rehber112Yolu, metin);
}

// Kontrol listesinin sonuna, sadece bu çalıştırmada eklenen konuları yaz
if (eklenenSenaryo + eklenenOncesi > 0) {
  const bolumBasligi = '## Yeni konular ve kaynakları';
  let liste = fs.readFileSync(kontrolListesiYolu, 'utf8').trimEnd() + '\n';
  if (!liste.includes(bolumBasligi)) {
    liste += `\n${bolumBasligi}\n\nBu bölümü \`betikler/konulari-aktar.mjs\` yazdı. Buradaki bütün sekmeler taslaktır.\n`;
  }
  for (const [ad, kategoriId] of Object.entries(kategoriKimlikleri)) {
    const metin = kategoriler[kategoriId].kontrolMetni;
    if (metin !== '') {
      liste += `\n### Yeni konular: ${ad} (\`veri/senaryolar/${kategoriId}-yeni.js\`)\n${metin}`;
    }
  }
  fs.writeFileSync(kontrolListesiYolu, liste);
}

console.log(`Eklenen yeni senaryo: ${eklenenSenaryo}`);
console.log(`Öncesi sekmesi eklenen eski senaryo: ${eklenenOncesi}`);
console.log(`Daha önce eklenmiş, atlanan: ${atlanan}`);
console.log(sorunlar.length === 0 ? 'Sorun yok.' : 'SORUNLAR:\n' + sorunlar.join('\n'));
