// Bu dosya Koruma Modu'nun arka planda çalışan görevidir. Android yeni bir konum verdikçe çalışır:
// konumu ve pili alır, önce telefona kaydeder, sonra sunucuya göndermeyi dener.
// İnternet yoksa konum telefonda bekler; sadece en yenisi tutulur.
// Koruma Modu kapalıysa hiçbir şey kaydetmez ve göndermez.

import { Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as TaskManager from 'expo-task-manager';
import * as Battery from 'expo-battery';
import { konumGonder } from './korumaSunucu';
import {
  korumaAyarlariniOku,
  korumaSonKonumuOku,
  korumaSonKonumuKaydet,
  korumaDurumuKaydet,
} from './depolama';

export const KORUMA_GOREVI = 'koruma-modu-konum'; // Görevin adı; başlatırken ve durdururken kullanılır

// Arka plan görevi sadece yüklenen Android APK'sında çalışır (Expo Go'da ve web'de yoktur)
export function arkaPlanCalisirMi() {
  return Platform.OS === 'android' && Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;
}

// Pil yüzdesini 0-100 arası verir; telefon söyleyemezse null
async function pilYuzdesiniOku() {
  try {
    const seviye = await Battery.getBatteryLevelAsync(); // 0 ile 1 arası, bilinmiyorsa -1
    if (seviye < 0) {
      return null;
    }
    return Math.round(seviye * 100);
  } catch (hata) {
    return null;
  }
}

// Android'in verdiği konumlardan en yenisini telefona kaydeder
async function enYeniKonumuKaydet(konumlar) {
  let enYeni = null;
  for (const konum of konumlar) {
    if (enYeni === null || konum.timestamp > enYeni.timestamp) {
      enYeni = konum;
    }
  }
  if (!enYeni || !enYeni.coords) {
    return; // Konum alınamadı: boş koordinat kaydetmiyoruz
  }
  const kayitli = await korumaSonKonumuOku();
  if (kayitli && kayitli.konumZamani >= enYeni.timestamp) {
    return; // Telefonda zaten daha yeni bir konum var
  }
  await korumaSonKonumuKaydet({
    enlem: enYeni.coords.latitude,
    boylam: enYeni.coords.longitude,
    dogruluk: enYeni.coords.accuracy, // Hata payı, metre
    pil: await pilYuzdesiniOku(),
    konumZamani: enYeni.timestamp, // Konumun alındığı an
    gonderildi: false,
  });
}

// Telefonda bekleyen konum varsa sunucuya gönderir.
// Görev her konumda, Ana Sayfa da her açılışta bunu çağırır.
export async function bekleyenKonumuGonder() {
  const kayit = await korumaSonKonumuOku();
  if (!kayit || kayit.gonderildi) {
    return;
  }
  // Açık mı diye göndermeden hemen önce bakıyoruz; kapatıldıysa gönderme
  const ayarlar = await korumaAyarlariniOku();
  if (!ayarlar.acik || !ayarlar.cihazAnahtari) {
    return;
  }

  const sonuc = await konumGonder(ayarlar.cihazAnahtari, kayit);

  // Biz gönderirken Koruma Modu kapatılmış olabilir; o zaman sonucu yazmaya gerek yok
  const simdikiAyarlar = await korumaAyarlariniOku();
  if (!simdikiAyarlar.acik) {
    return;
  }
  await korumaDurumuKaydet({ zaman: Date.now(), basarili: sonuc.basarili, neden: sonuc.neden, mesaj: sonuc.mesaj });

  // Gönderildiyse ya da sunucu bu konumu zaten istemiyorsa bir daha deneme
  const tekrarDenenmesin = sonuc.basarili || sonuc.neden === 'eski_konum' || sonuc.neden === 'gecersiz_konum';
  if (tekrarDenenmesin) {
    const simdikiKayit = await korumaSonKonumuOku();
    // Bu arada yeni bir konum geldiyse ona dokunma
    if (simdikiKayit && simdikiKayit.konumZamani === kayit.konumZamani) {
      await korumaSonKonumuKaydet({ ...simdikiKayit, gonderildi: true });
    }
  }
}

// Android'den konum gelince yapılacaklar
export async function konumGelince({ data, error }) {
  try {
    const ayarlar = await korumaAyarlariniOku();
    if (!ayarlar.acik || error || !data || !data.locations) {
      return;
    }
    await enYeniKonumuKaydet(data.locations);
    await bekleyenKonumuGonder();
  } catch (hata) {
    // Arka planda hata olsa bile uygulama çökmesin; bir sonraki konumda yeniden denenir
  }
}

// Görevi Android'e tanıt. Bu satırlar bir ekranın içinde değil, dosyanın en dışında olmalı.
if (arkaPlanCalisirMi()) {
  TaskManager.defineTask(KORUMA_GOREVI, konumGelince);
}
