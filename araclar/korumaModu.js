// Bu dosya Koruma Modu'nu açar, kapatır ve sunucudaki veriyi siler. Ekranlar bu fonksiyonları çağırır.
// Koruma Modu varsayılan olarak KAPALIDIR ve kullanıcı onay vermeden açılmaz.
// Açıkken Android'in "ön plan servisi" çalışır: kalıcı bir bildirim görünür ve ekran kapansa da konum gelir.
// Her fonksiyon { basarili, mesaj } döndürür; ekran bu mesajı gösterir.

import { Platform, PermissionsAndroid } from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import { KORUMA_GOREVI, arkaPlanCalisirMi } from './korumaGorevi';
import { sunucuAyarliMi, korumaBaslat, verimiSil, gonderimleriIptalEt } from './korumaSunucu';
import {
  korumaAyarlariniOku,
  korumaAyarlariniKaydet,
  korumaSonKonumuOku,
  korumaSonKonumuKaydet,
  korumaDurumuOku,
  korumaDurumuKaydet,
} from './depolama';

// Koruma Modu bu telefonda çalışabilir mi? Çalışamazsa nedenini yazar.
export function korumaKullanilabilirMi() {
  if (!sunucuAyarliMi()) {
    return { kullanilabilir: false, neden: 'Koruma Modu henüz ayarlanmadı.' };
  }
  if (!arkaPlanCalisirMi()) {
    return { kullanilabilir: false, neden: 'Bu özellik yüklenen APK sürümünde çalışır.' };
  }
  return { kullanilabilir: true };
}

// Ekranların göstereceği her şeyi tek seferde okur
export async function korumaBilgisiniOku() {
  const ayarlar = await korumaAyarlariniOku();
  return {
    acik: ayarlar.acik === true,
    paylasimKodu: ayarlar.paylasimKodu || null, // Kod varsa sunucuda bir kayıt da vardır
    sonKonum: await korumaSonKonumuOku(),
    durum: await korumaDurumuOku(),
  };
}

// Konum ve bildirim izinlerini ister. Sonuç: { basarili: true } ya da { basarili: false, mesaj }
async function izinleriIste() {
  const konumIzni = await Location.requestForegroundPermissionsAsync();
  if (konumIzni.status !== 'granted') {
    return { basarili: false, mesaj: 'Konum izni verilmediği için Koruma Modu açılmadı. İzni telefonun Ayarlar bölümünden verebilirsin.' };
  }
  const konumAcikMi = await Location.hasServicesEnabledAsync();
  if (!konumAcikMi) {
    return { basarili: false, mesaj: 'Telefonun konum (GPS) ayarı kapalı. Açıp tekrar dene.' };
  }
  // Android 13 ve üstünde (API 33) bildirim göstermek izne bağlı. Koruma Modu açıkken bunu gösteren
  // bildirim mutlaka görünsün istiyoruz; bu yüzden izin yoksa hiç açmıyoruz.
  if (Platform.Version >= 33) {
    const bildirimIzni = await PermissionsAndroid.request('android.permission.POST_NOTIFICATIONS');
    if (bildirimIzni !== PermissionsAndroid.RESULTS.GRANTED) {
      return { basarili: false, mesaj: 'Bildirim izni verilmediği için Koruma Modu açılmadı. Açık olduğunu her zaman görebilmen için bildirim gerekiyor. İzni telefonun Ayarlar bölümünden verebilirsin.' };
    }
  }
  return { basarili: true };
}

// Konum güncellemelerini durdurur; kalıcı bildirim de bununla birlikte kapanır
async function konumTakibiniDurdur() {
  const calisiyorMu = await Location.hasStartedLocationUpdatesAsync(KORUMA_GOREVI);
  if (calisiyorMu) {
    await Location.stopLocationUpdatesAsync(KORUMA_GOREVI);
  }
}

// Koruma Modu'nu açar. onayVerildi sadece kullanıcı onay ekranını kabul edince true olur.
export async function korumayiAc(onayVerildi) {
  if (onayVerildi !== true) {
    return { basarili: false, mesaj: 'Onay verilmeden Koruma Modu açılmaz.' };
  }
  const destek = korumaKullanilabilirMi();
  if (!destek.kullanilabilir) {
    return { basarili: false, mesaj: destek.neden };
  }

  try {
    const izin = await izinleriIste();
    if (!izin.basarili) {
      return izin;
    }

    // Kodlar yoksa ya da sunucu eski kaydı silmişse yeni kodlar al. Varsa aynı kodla devam et:
    // yakınlarının elindeki paylaşım kodu değişmesin.
    let ayarlar = await korumaAyarlariniOku();
    const eskiDurum = await korumaDurumuOku();
    const kayitSilinmis = eskiDurum !== null && eskiDurum.neden === 'anahtar_yok';
    if (!ayarlar.cihazAnahtari || kayitSilinmis) {
      const baslangic = await korumaBaslat();
      if (!baslangic.basarili) {
        return { basarili: false, mesaj: 'Koruma Modu açılamadı. ' + baslangic.mesaj };
      }
      ayarlar = { cihazAnahtari: baslangic.cihazAnahtari, paylasimKodu: baslangic.paylasimKodu };
    }

    // Eski oturumdan kalan konum ve durum yazısı karışmasın
    await korumaSonKonumuKaydet(null);
    await korumaDurumuKaydet(null);
    await korumaAyarlariniKaydet({ ...ayarlar, acik: true, onayZamani: Date.now() });

    await Location.startLocationUpdatesAsync(KORUMA_GOREVI, {
      accuracy: Location.Accuracy.Balanced, // "Dengeli": Wi-Fi ve baz istasyonu ağırlıklı, pili az yorar
      timeInterval: 60000, // Hedef: dakikada bir
      distanceInterval: 0, // Telefon hareket etmese de konum gelsin
      foregroundService: {
        notificationTitle: 'Koruma Modu AÇIK',
        notificationBody: 'Konumun paylaşılıyor. Kapatmak için dokun.',
      },
    });
    return { basarili: true, mesaj: 'Koruma Modu açıldı. İlk konum birkaç dakika içinde gönderilir.' };
  } catch (hata) {
    // Yarım açık kalmasın: ne olduysa tamamen kapat
    await korumayiKapat();
    return { basarili: false, mesaj: 'Koruma Modu başlatılamadı. Uygulamayı kapatıp yeniden dene.' };
  }
}

// Koruma Modu'nu kapatır. Gönderim HEMEN durur; sunucudaki son konum ise silinene kadar kalır.
export async function korumayiKapat() {
  let kaydedildi = true;
  let takipDurdu = true;
  try {
    // 1) Önce "kapalı" yaz: görev bundan sonra çalışsa bile bir şey göndermez
    const ayarlar = await korumaAyarlariniOku();
    await korumaAyarlariniKaydet({ ...ayarlar, acik: false });
  } catch (hata) {
    kaydedildi = false;
  }
  // 2) O anda yolda olan gönderim varsa yarıda kes
  gonderimleriIptalEt();
  // 3) Konum takibini ve bildirimi kapat
  try {
    await konumTakibiniDurdur();
  } catch (hata) {
    takipDurdu = false;
  }

  if (!kaydedildi || !takipDurdu) {
    return {
      basarili: false,
      mesaj: 'Koruma Modu tam kapatılamadı. Tekrar dene; olmazsa telefonun Ayarlar > Uygulamalar > Hayat360 bölümünden "Durmaya zorla"yı seç.',
    };
  }
  return { basarili: true, mesaj: 'Koruma Modu kapandı, artık konum gönderilmiyor. Son konumun sunucuda duruyor; istersen silebilirsin.' };
}

// Önce gönderimi durdurur, sonra sunucudaki veriyi siler.
// Sunucudan "silindi" cevabı gelmeden asla "silindi" demez.
export async function korumaVerisiniSil() {
  const kapatma = await korumayiKapat();
  if (!kapatma.basarili) {
    return { basarili: false, mesaj: 'Verin SİLİNMEDİ, çünkü önce gönderim durdurulamadı. ' + kapatma.mesaj };
  }
  const ayarlar = await korumaAyarlariniOku();
  if (!ayarlar.cihazAnahtari) {
    return { basarili: true, mesaj: 'Bu telefonun sunucuda kaydı yok.' };
  }

  const sonuc = await verimiSil(ayarlar.cihazAnahtari);
  if (!sonuc.basarili) {
    // Anahtarı saklıyoruz ki internet gelince tekrar silinebilsin
    return {
      basarili: false,
      mesaj: 'Gönderim durdu ama sunucudaki verin SİLİNEMEDİ. ' + sonuc.mesaj + ' İnternet gelince tekrar dene.',
    };
  }

  // Sunucuda kalmadı; telefondaki kodları ve son konumu da temizle
  await korumaAyarlariniKaydet({ acik: false });
  await korumaSonKonumuKaydet(null);
  await korumaDurumuKaydet(null);
  return { basarili: true, mesaj: 'Sunucudaki verin silindi. Eski paylaşım kodu artık çalışmaz.' };
}

// Paylaşım kodunu 5'erli iki parça yazar, okuması kolay olsun: "ABCDE 23456"
export function koduGoster(kod) {
  return kod.slice(0, 5) + ' ' + kod.slice(5);
}

// Seçilen kişilere paylaşım kodunu içeren SMS ekranını açar (Gönder'e kullanıcı basar)
export async function koduSmsIleGonder(telefonlar, kod) {
  const metin =
    'Hayat360 Koruma Modu kodum: ' + koduGoster(kod) +
    '. Son konumumu görmek için Hayat360 > Ana Sayfa > Yakınımı Gör ekranına yaz. Bu kodu başkasına verme.';
  try {
    const smsVar = await SMS.isAvailableAsync();
    if (!smsVar) {
      return { basarili: false, mesaj: 'Bu cihazda SMS gönderilemiyor. Kodu yakınına kendin söyleyebilirsin.' };
    }
    await SMS.sendSMSAsync(telefonlar, metin);
    return { basarili: true, mesaj: 'SMS ekranı açıldı. Göndermek için SMS uygulamasında Gönder’e bas.' };
  } catch (hata) {
    return { basarili: false, mesaj: 'SMS ekranı açılamadı. Kodu yakınına kendin söyleyebilirsin.' };
  }
}
