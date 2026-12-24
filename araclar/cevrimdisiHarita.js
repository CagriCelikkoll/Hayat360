// Bu dosya Çevrimdışı Harita'nın indirme, listeleme ve silme işlerini yapar (MapLibre kütüphanesi).
// İnternet kuralı: kütüphanenin interneti hep KAPALIDIR; sadece kullanıcı "indir"e basınca açılır ve
// indirme bitince, iptal edilince ya da hata olunca tekrar kapanır. Sadece tiles.openfreemap.org kullanılır.
// Dikkat: kütüphane, harita ekranda yüklenmeden çağrılırsa çöker. Bu yüzden ekran önce boş haritayı yükler.

import { AppState, Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { haritaBolgeleriniOku, haritaBolgeleriniKaydet } from './depolama';
import { mesafeMetre } from './konumHesap';
import { EN_KUCUK_ZOOM, EN_BUYUK_ZOOM, EN_FAZLA_KARO, EN_FAZLA_MB, kutuHesapla, sinirKontrolu } from './haritaHesap';

export const STIL_ADRESI = 'https://tiles.openfreemap.org/styles/dark'; // Koyu harita görünümü
export const EN_FAZLA_BOLGE = 3;

// Boyut 64'lük paketler halinde güncellenir; 50 MB'ı aşmamak için biraz önce, 45 MB'ta dururuz
const DURMA_BOYUTU = (EN_FAZLA_MB - 5) * 1024 * 1024;
const HAREKETSIZLIK_SINIRI = 45000; // 45 saniye hiç ilerlemezse vazgeç
const EN_YAKIN_BOLGE_METRE = 5000; // Aynı yeri iki kez indirmeyelim

let kutuphane = null;
let indirmeSuruyor = false;
let indirilenPaket = null;
let iptalNedeni = ''; // Boş değilse indirme durdurulacak demektir

function bekle(milisaniye) {
  return new Promise((bitti) => setTimeout(bitti, milisaniye));
}

// Harita bu telefonda çalışabilir mi? Kütüphaneyi yüklemeden bakar.
export function haritaKullanilabilirMi() {
  return Platform.OS === 'android' && Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;
}

// Kütüphaneyi sadece harita ekranı açılınca yükler. Yüklenemezse null döner, uygulama çökmez.
export function haritaKutuphanesi() {
  if (!haritaKullanilabilirMi()) {
    return null;
  }
  if (!kutuphane) {
    try {
      kutuphane = require('@maplibre/maplibre-react-native');
    } catch (hata) {
      kutuphane = null;
    }
  }
  return kutuphane;
}

// Kütüphanenin internetini kapatır. Komutun telefona ulaşması için kısa bir süre bekler.
async function internetiKapat() {
  kutuphane.NetworkManager.setConnected(false);
  await bekle(500);
}

async function paketiSil(id) {
  try {
    await kutuphane.OfflineManager.deletePack(id);
    return true;
  } catch (hata) {
    return false;
  }
}

// Harita yüklenince İLK çağrılan fonksiyon: interneti kapatır, inmiş bölgeleri verir.
// Yarım kalmış indirme (ör. uygulama kapandıysa) varsa onu temizler.
export async function bolgeleriHazirla() {
  while (indirmeSuruyor) {
    await bekle(200); // Ekrandan çıkılıp hemen dönüldüyse önceki indirmenin durmasını bekle
  }
  await internetiKapat();

  const paketler = await kutuphane.OfflineManager.getPacks();
  const kayitlar = await haritaBolgeleriniOku();
  const bolgeler = [];
  for (const paket of paketler) {
    const kayit = kayitlar.find((aday) => aday.id === paket.id);
    if (kayit) {
      bolgeler.push(kayit);
      continue;
    }
    // Kaydı yok: gerçekten tamamlanmışsa kaydını yeniden oluştur, yarım kalmışsa sil
    const durum = await paket.status();
    if (durum && durum.state === 'complete') {
      bolgeler.push(kayitOlustur(paket, durum.completedResourceSize));
    } else {
      await paketiSil(paket.id);
    }
  }
  bolgeler.sort((a, b) => b.zaman - a.zaman); // En yeni üstte
  await haritaBolgeleriniKaydet(bolgeler);
  return bolgeler;
}

function kayitOlustur(paket, boyut) {
  return {
    id: paket.id,
    kutu: paket.metadata.kutu,
    merkez: paket.metadata.merkez,
    zaman: paket.metadata.zaman,
    boyut: boyut,
  };
}

// Konumun çevresindeki 20x20 km'yi indirir. ilerlemeGelince({ yuzde, boyut }) ile haber verir.
// Sonuç: { basarili: true, bolgeler } ya da { basarili: false, mesaj }
export async function bolgeIndir(konum, ilerlemeGelince) {
  if (indirmeSuruyor) {
    return { basarili: false, mesaj: 'Zaten bir indirme sürüyor.' };
  }
  indirmeSuruyor = true; // En başta işaretle: ekrandan hemen çıkılırsa indirmeyiDurdur bunu görsün
  iptalNedeni = '';
  try {
    return await denetleVeIndir(konum, ilerlemeGelince);
  } finally {
    indirilenPaket = null;
    indirmeSuruyor = false;
  }
}

async function denetleVeIndir(konum, ilerlemeGelince) {
  // 1) İndirmeden önceki denetimler
  const kayitlar = await haritaBolgeleriniOku();
  if (kayitlar.length >= EN_FAZLA_BOLGE) {
    return { basarili: false, mesaj: 'En fazla 3 bölge indirebilirsin. Yenisi için birini sil.' };
  }
  const yakinBolge = kayitlar.find((kayit) => {
    return mesafeMetre(kayit.merkez.enlem, kayit.merkez.boylam, konum.enlem, konum.boylam) < EN_YAKIN_BOLGE_METRE;
  });
  if (yakinBolge) {
    return { basarili: false, mesaj: 'Bu bölge zaten indirilmiş. Yenilemek için önce sil, sonra tekrar indir.' };
  }
  const kutu = kutuHesapla(konum.enlem, konum.boylam);
  if (!sinirKontrolu(kutu).uygun) {
    return { basarili: false, mesaj: 'Bu bölge 3.000 karo ya da 50 MB sınırını aşıyor; indirilmedi.' };
  }

  // 2) İnterneti aç ve indir
  if (iptalNedeni !== '') {
    return { basarili: false, mesaj: iptalNedeni };
  }
  // Uygulama arka plana geçerse sınırları denetleyemeyiz; bu yüzden indirme durur
  const uygulamaDinleyicisi = AppState.addEventListener('change', (durum) => {
    if (durum === 'background') {
      indirmeyiDurdur('Uygulamadan çıktığın için indirme durdu. Tekrar deneyebilirsin.');
    }
  });

  try {
    let tamamlandi = false;
    kutuphane.NetworkManager.setConnected(true);
    indirilenPaket = await kutuphane.OfflineManager.createPack(
      {
        mapStyle: STIL_ADRESI,
        bounds: [kutu.bati, kutu.guney, kutu.dogu, kutu.kuzey],
        minZoom: EN_KUCUK_ZOOM,
        maxZoom: EN_BUYUK_ZOOM,
        metadata: { kutu: kutu, merkez: { enlem: konum.enlem, boylam: konum.boylam }, zaman: Date.now() },
      },
      (paket, durum) => {
        if (durum.state === 'complete') {
          tamamlandi = true;
        }
      },
      () => {} // Tek bir isteğin hatası önemli değil, kütüphane yeniden dener. Hiç ilerlemezse aşağıda dururuz
    );

    const sonuc = await indirmeyiIzle(indirilenPaket, () => tamamlandi, ilerlemeGelince);
    await internetiKapat();
    if (!sonuc.basarili) {
      await paketiSil(indirilenPaket.id); // Yarım harita bırakma
      return sonuc;
    }
    const bolgeler = [kayitOlustur(indirilenPaket, sonuc.boyut), ...kayitlar];
    await haritaBolgeleriniKaydet(bolgeler);
    return { basarili: true, bolgeler: bolgeler };
  } catch (hata) {
    await internetiKapat();
    if (indirilenPaket) {
      await paketiSil(indirilenPaket.id);
    }
    return { basarili: false, mesaj: 'Harita indirilemedi. Telefonda yer olduğundan emin olup tekrar dene.' };
  } finally {
    uygulamaDinleyicisi.remove();
  }
}

// Yarım saniyede bir bakar: bitti mi, iptal edildi mi, sınır aşıldı mı, internet mi yok?
async function indirmeyiIzle(paket, tamamlandiMi, ilerlemeGelince) {
  let sonSayi = -1;
  let sonHareket = Date.now();

  while (true) {
    if (iptalNedeni !== '') {
      return { basarili: false, mesaj: iptalNedeni };
    }
    const durum = await paket.status();
    if (!durum) {
      return { basarili: false, mesaj: 'İndirme bulunamadı. Tekrar dene.' };
    }
    // İndirirken sınır denetimi. requiredResourceCount: inecek her şey (karolar + yazı tipi dosyaları)
    if (durum.requiredResourceCount > EN_FAZLA_KARO || durum.completedResourceSize > DURMA_BOYUTU) {
      return { basarili: false, mesaj: 'İndirme 3.000 karo ya da 50 MB sınırına yaklaştığı için durduruldu.' };
    }
    if (tamamlandiMi() || durum.state === 'complete') {
      return { basarili: true, boyut: durum.completedResourceSize };
    }

    if (durum.completedResourceCount !== sonSayi) {
      sonSayi = durum.completedResourceCount;
      sonHareket = Date.now();
    } else if (Date.now() - sonHareket > HAREKETSIZLIK_SINIRI) {
      return { basarili: false, mesaj: 'İndirme ilerlemiyor. İnternet bağlantını kontrol edip tekrar dene.' };
    }
    ilerlemeGelince({ yuzde: Math.floor(durum.percentage), boyut: durum.completedResourceSize });
    await bekle(500);
  }
}

// İptal düğmesi, ekrandan çıkmak ve uygulamadan çıkmak bunu çağırır. İnterneti hemen kapatır;
// yarım kalan haritayı bolgeIndir siler.
export function indirmeyiDurdur(neden) {
  if (!indirmeSuruyor) {
    return;
  }
  iptalNedeni = neden;
  kutuphane.NetworkManager.setConnected(false);
  if (indirilenPaket) {
    indirilenPaket.pause().catch(() => {});
  }
}

// İnmiş bir bölgeyi siler. Sonuç: { basarili, bolgeler }
export async function bolgeSil(id) {
  const silindi = await paketiSil(id);
  const kayitlar = await haritaBolgeleriniOku();
  if (!silindi) {
    return { basarili: false, bolgeler: kayitlar };
  }
  const kalan = kayitlar.filter((kayit) => kayit.id !== id);
  await haritaBolgeleriniKaydet(kalan);
  return { basarili: true, bolgeler: kalan };
}
