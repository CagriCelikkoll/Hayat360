// Bu dosya yön ekranı görünürken GPS'i ve pusulayı dinler.
// Ekran kapanınca dönen "durdur" fonksiyonu çağrılır; ikisi de susar, pil harcanmaz.
// Hesap burada yapılmaz: sadece "neredeyim" ve "telefon nereye bakıyor" bilgisi iletilir.

import { Platform } from 'react-native';
import * as Location from 'expo-location';
import { konumuAyrintiliAl } from './konum';

// dinleyici.konumGelince({ enlem, boylam, dogruluk })
// dinleyici.hataOlunca('kullanıcıya yazılacak mesaj')
// dinleyici.pusulaGelince(aci, mesaj) — mesaj boşsa pusula güvenilir, doluysa ayar ipucu
// Web'de pusula hiç istenmez (tarayıcıda sensör yok, kütüphane sadece uyarı basar).
export function yonuIzlemeyiBaslat(dinleyici) {
  let iptal = false;
  const abonelik = { konum: null, pusula: null };
  let zamanlayici = null;
  let pusulaGeldi = false;
  let konumVar = false;

  async function baslat() {
    const ilk = await konumuAyrintiliAl();
    if (iptal) return;
    if (!ilk.basarili) {
      dinleyici.hataOlunca(ilk.mesaj);
      return;
    }
    konumVar = true;
    dinleyici.konumGelince({ enlem: ilk.enlem, boylam: ilk.boylam, dogruluk: ilk.dogruluk });

    try {
      // distanceInterval: en az 1 metre gidince haber ver. Yürüyünce mesafe güncellensin.
      abonelik.konum = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 1, timeInterval: 2000 },
        (yeni) => {
          if (iptal) return;
          dinleyici.konumGelince({
            enlem: yeni.coords.latitude,
            boylam: yeni.coords.longitude,
            dogruluk: yeni.coords.accuracy,
          });
        }
      );
    } catch (hata) {
      if (!iptal && !konumVar) {
        dinleyici.hataOlunca('Konum takibi başlatılamadı.');
      }
    }
    if (iptal) {
      if (abonelik.konum) abonelik.konum.remove();
      return;
    }

    if (Platform.OS === 'web') {
      return;
    }

    try {
      abonelik.pusula = await Location.watchHeadingAsync((heading) => {
        if (iptal) return;
        // trueHeading gerçek kuzeydir. -1 ise sensör onu veremedi; manyetik kuzeyi kullanırız.
        const aci = heading.trueHeading >= 0 ? heading.trueHeading : heading.magHeading;
        if (aci < 0) return;
        pusulaGeldi = true;
        if (zamanlayici) {
          clearTimeout(zamanlayici);
          zamanlayici = null;
        }
        // accuracy: 3 yüksek, 2 orta, 1 düşük, 0 hiç ayarlı değil (iOS ve Android aynı ölçek)
        const mesaj = heading.accuracy === 0 || heading.accuracy === 1
          ? 'Telefonu havada 8 çizerek pusulayı ayarla'
          : '';
        dinleyici.pusulaGelince(aci, mesaj);
      });
    } catch (hata) {
      if (!iptal) {
        dinleyici.pusulaGelince(null, 'Bu telefonda pusula okunamadı. Mesafe yine gösterilir.');
      }
      return;
    }
    if (iptal) {
      if (abonelik.pusula) abonelik.pusula.remove();
      return;
    }

    // Birkaç saniyede hiç açı gelmezse sensör henüz ayarlı değildir
    if (!pusulaGeldi) {
      zamanlayici = setTimeout(() => {
        if (iptal || pusulaGeldi) return;
        dinleyici.pusulaGelince(null, 'Telefonu havada 8 çizerek pusulayı ayarla');
      }, 5000);
    }
  }

  baslat();

  return function durdur() {
    iptal = true;
    if (zamanlayici) clearTimeout(zamanlayici);
    if (abonelik.konum) abonelik.konum.remove();
    if (abonelik.pusula) abonelik.pusula.remove();
  };
}
