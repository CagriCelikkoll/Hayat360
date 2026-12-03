// Bu dosya "Konumumu Gönder" özelliğinin mantığını içerir:
// GPS ile konumu alır (GPS internetsiz de çalışır) ve acil kişilere gönderilecek SMS'i hazırlar.
// Güvenli nokta ekranı da aynı GPS okumasını kullanır. Harita bağlantısı isteğe bağlıdır.
// Her adım bir "sonuç" nesnesi döndürür; ekran bu sonuca göre kullanıcıya mesaj gösterir.

import { Linking, Platform } from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import { acilKisileriOku } from './depolama';

// Konum izninin şu anki durumunu öğrenir: 'granted' (verildi), 'denied' (reddedildi), 'undetermined' (hiç sorulmadı)
export async function konumIzniDurumu() {
  try {
    const izin = await Location.getForegroundPermissionsAsync();
    return izin.status;
  } catch (hata) {
    return 'undetermined';
  }
}

// SMS metnini oluşturur
export function konumMesajiOlustur(enlem, boylam) {
  return (
    'ACİL! Yardıma ihtiyacım var. Konumum: ' +
    enlem + ', ' + boylam +
    ' https://maps.google.com/?q=' + enlem + ',' + boylam +
    ' - Hayat360'
  );
}

// Profil'de kayıtlı acil kişileri okuyup "SMS alıcıları: Annem (0555...), ..." yazısını hazırlar.
// Ana Sayfa bu yazıyı göstererek SMS'in kime hazırlanacağını önceden söyler.
export async function smsAlicilariYazisi() {
  const kisiler = await acilKisileriOku();
  const telefonuOlanlar = kisiler.filter((kisi) => kisi.telefon);
  if (telefonuOlanlar.length === 0) {
    return 'Kayıtlı acil kişi yok; SMS alıcısız açılır. Profil’den acil kişi ekleyebilirsin.';
  }
  const isimler = telefonuOlanlar.map((kisi) => (kisi.ad ? kisi.ad + ' (' + kisi.telefon + ')' : kisi.telefon));
  return 'SMS alıcıları: ' + isimler.join(', ');
}

// İzin ister ve GPS ile konumu sayı olarak alır.
// "Konumumu Gönder", mesajlardaki SOS ve güvenli nokta kaydı bunu kullanır.
// Sonuç: { basarili: true, enlem, boylam, dogruluk } ya da { basarili: false, mesaj }
// dogruluk: GPS'in hata payı, metre cinsinden (ör. 12 → "±12 m"). Yoksa null.
export async function konumuAyrintiliAl() {
  // 1) Konum izni iste
  let izin;
  try {
    izin = await Location.requestForegroundPermissionsAsync();
  } catch (hata) {
    return { basarili: false, mesaj: 'Konum izni istenemedi. Bu cihazda konum özelliği kullanılamıyor olabilir.' };
  }
  if (izin.status !== 'granted') {
    return {
      basarili: false,
      mesaj: 'Konum izni verilmedi. Telefonun Ayarlar > Uygulamalar bölümünden Hayat360’a konum izni verebilirsin.',
    };
  }

  // 2) GPS ile konumu al (internet gerekmez; sinyal uydudan gelir)
  try {
    const konum = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    return {
      basarili: true,
      enlem: konum.coords.latitude,
      boylam: konum.coords.longitude,
      dogruluk: konum.coords.accuracy,
    };
  } catch (hata) {
    return {
      basarili: false,
      mesaj: 'Konum alınamadı. Telefonun konum (GPS) ayarının açık olduğundan emin ol; mümkünse açık bir alana çıkıp tekrar dene.',
    };
  }
}

// SMS metni için konumu yazıya çevirir (virgülden sonra 6 basamak, yaklaşık 10 cm).
// Sonuç: { basarili: true, enlem: '40.123456', boylam: '29.123456' } ya da { basarili: false, mesaj }
export async function konumuAl() {
  const sonuc = await konumuAyrintiliAl();
  if (!sonuc.basarili) {
    return sonuc;
  }
  return {
    basarili: true,
    enlem: sonuc.enlem.toFixed(6),
    boylam: sonuc.boylam.toFixed(6),
  };
}

// Kayıtlı noktayı telefonun harita uygulamasında açar.
// İnternet yoksa veya harita uygulaması yoksa uygulama çökmez; sadece açılmaz.
export async function haritadaAc(enlem, boylam) {
  const harita = 'https://maps.google.com/?q=' + enlem + ',' + boylam;
  // geo: Android'in kendi harita uygulamasını internetsiz de açabilir (noktayı işaretler)
  const geo = 'geo:' + enlem + ',' + boylam + '?q=' + enlem + ',' + boylam;

  try {
    if (Platform.OS === 'web') {
      // Aynı sekmede uygulamadan çıkmayalım. 'noopener' Chrome'da pencere
      // açılsa bile null döndürür; o yüzden önce referansı alıp sonra koparıyoruz.
      const pencere = window.open(harita, '_blank');
      if (!pencere) {
        return { basarili: false, mesaj: 'Harita sekmesi açılamadı.' };
      }
      pencere.opener = null;
      return { basarili: true };
    }
    if (Platform.OS === 'android') {
      await Linking.openURL(geo);
      return { basarili: true };
    }
    await Linking.openURL(harita);
    return { basarili: true };
  } catch (hata) {
    try {
      await Linking.openURL(harita);
      return { basarili: true };
    } catch (ikinciHata) {
      return { basarili: false, mesaj: 'Harita açılamadı. İnternet veya harita uygulaması olmayabilir.' };
    }
  }
}

// Konumu alıp SMS ekranını açar. Sonuç: { basarili: true/false, mesaj: 'kullanıcıya gösterilecek yazı' }
export async function konumumuGonder() {
  // 1-2) İzin iste ve GPS ile konumu al
  const konumSonucu = await konumuAl();
  if (!konumSonucu.basarili) {
    return konumSonucu;
  }
  const enlem = konumSonucu.enlem;
  const boylam = konumSonucu.boylam;

  const smsMetni = konumMesajiOlustur(enlem, boylam);
  const konumYazisi = 'Konumun: ' + enlem + ', ' + boylam;

  // 3) Bu cihaz SMS gönderebiliyor mu?
  let smsVar = false;
  try {
    smsVar = await SMS.isAvailableAsync();
  } catch (hata) {
    smsVar = false;
  }
  if (!smsVar) {
    return { basarili: false, mesaj: 'Bu cihazda SMS gönderilemiyor. ' + konumYazisi };
  }

  // 4) Acil kişileri oku ve SMS ekranını aç
  const kisiler = await acilKisileriOku();
  const numaralar = kisiler.map((kisi) => kisi.telefon).filter((telefon) => telefon); // Telefonu boş olanları atla

  try {
    await SMS.sendSMSAsync(numaralar, smsMetni);
  } catch (hata) {
    return { basarili: false, mesaj: 'SMS ekranı açılamadı. ' + konumYazisi };
  }

  if (numaralar.length === 0) {
    return {
      basarili: true,
      mesaj: 'SMS ekranı alıcısız açıldı; alıcıyı SMS uygulamasında seçebilirsin. ' + konumYazisi,
    };
  }
  return { basarili: true, mesaj: 'SMS ekranı açıldı. Göndermek için SMS uygulamasında Gönder’e bas. ' + konumYazisi };
}
