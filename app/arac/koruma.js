// Bu dosya "Koruma Modu" ekranıdır: onay alıp açar, kapatır, paylaşım kodunu gösterir, veriyi siler.
// Koruma Modu varsayılan olarak kapalıdır. Asıl işi araclar/korumaModu.js yapar, burası sadece ekrandır.
// Expo Go'da, web'de ya da .env yokken açılmaz; ekran nedenini yazar.

import { useState, useCallback } from 'react';
import { Linking } from 'react-native';
import { useFocusEffect } from 'expo-router';

import { renkler } from '../../araclar/tema';
import { saatYazisi } from '../../araclar/zaman';
import {
  korumaKullanilabilirMi,
  korumaBilgisiniOku,
  korumayiAc,
  korumayiKapat,
  korumaVerisiniSil,
} from '../../araclar/korumaModu';

import AracEkrani from '../../bilesenler/AracEkrani';
import AracDugmesi from '../../bilesenler/AracDugmesi';
import BilgiKutusu from '../../bilesenler/BilgiKutusu';
import KorumaOnayKutusu from '../../bilesenler/KorumaOnayKutusu';
import KodPaylasma from '../../bilesenler/KodPaylasma';

const KORUMA_RENGI = '#A46FE1'; // Mor

// Açıkken gönderimin son durumunu anlatan yazı
function durumYazisi(bilgi) {
  if (!bilgi.durum) {
    return 'İlk konum bekleniyor. Bina içinde birkaç dakika sürebilir.';
  }
  const saat = saatYazisi(bilgi.durum.zaman);
  if (bilgi.durum.basarili) {
    return 'Son gönderim: ' + saat;
  }
  if (bilgi.durum.neden === 'baglanti_yok') {
    return 'Son deneme (' + saat + ') başarısız: ' + bilgi.durum.mesaj + ' Son konumun telefonda bekliyor, bağlantı gelince gönderilecek.';
  }
  return 'Son deneme (' + saat + ') başarısız: ' + bilgi.durum.mesaj;
}

export default function KorumaEkrani() {
  const destek = korumaKullanilabilirMi();
  const [bilgi, setBilgi] = useState(null); // { acik, paylasimKodu, sonKonum, durum }; okunana kadar null
  const [onayAcik, setOnayAcik] = useState(false);
  const [silmeSorusuAcik, setSilmeSorusuAcik] = useState(false);
  const [bekleniyor, setBekleniyor] = useState(false); // Bir işlem sürerken düğmelere basılamasın
  const [sonuc, setSonuc] = useState(null);

  // Ekran açıkken durumu 5 saniyede bir telefondan oku (internete çıkmaz)
  useFocusEffect(
    useCallback(() => {
      korumaBilgisiniOku().then(setBilgi);
      const sayac = setInterval(() => korumaBilgisiniOku().then(setBilgi), 5000);
      return () => clearInterval(sayac);
    }, [])
  );

  // Ortak kalıp: düğmeleri kilitle, işi yap, sonucu göster, ekranı yenile
  async function isiYap(is) {
    setBekleniyor(true);
    setSonuc(null);
    const yeniSonuc = await is();
    setSonuc(yeniSonuc);
    setBilgi(await korumaBilgisiniOku());
    setOnayAcik(false);
    setSilmeSorusuAcik(false);
    setBekleniyor(false);
  }

  const acik = bilgi !== null && bilgi.acik;
  const kod = bilgi !== null ? bilgi.paylasimKodu : null;

  return (
    <AracEkrani
      baslik="Koruma Modu"
      aciklama="Açtığında telefonun son konumunu ve pil durumunu, kodunu verdiğin yakınların görebilir. İnternet ister."
      ikon="shield-account"
      renk={KORUMA_RENGI}
      internetliMi
    >
      {!destek.kullanilabilir ? <BilgiKutusu renk={KORUMA_RENGI} yazi={destek.neden} /> : null}
      {sonuc ? <BilgiKutusu renk={sonuc.basarili ? renkler.guvenli : renkler.tehlike} yazi={sonuc.mesaj} /> : null}

      {/* KAPALI: önce onay kutusu açılır, sadece kabul edilirse başlar */}
      {destek.kullanilabilir && bilgi && !acik && !onayAcik ? (
        <>
          <BilgiKutusu renk={renkler.kartKenari} yazi="Koruma Modu KAPALI. Konumun gönderilmiyor." />
          <AracDugmesi yazi="Koruma Modu’nu Aç" ikon="power" renk={KORUMA_RENGI} aktifMi devreDisiMi={bekleniyor} dokununca={() => { setSonuc(null); setSilmeSorusuAcik(false); setOnayAcik(true); }} />
        </>
      ) : null}
      {destek.kullanilabilir && !acik && onayAcik ? (
        <KorumaOnayKutusu
          renk={KORUMA_RENGI}
          bekleniyor={bekleniyor}
          kabulEdince={() => isiYap(() => korumayiAc(true))}
          vazgecince={() => setOnayAcik(false)}
        />
      ) : null}

      {/* AÇIK: durum ve kapatma */}
      {acik ? (
        <>
          <BilgiKutusu renk={renkler.guvenli} yazi={'Koruma Modu AÇIK.\n' + durumYazisi(bilgi)} />
          <AracDugmesi yazi="Kapat" ikon="power" renk={renkler.tehlike} aktifMi devreDisiMi={bekleniyor} dokununca={() => isiYap(korumayiKapat)} />
          <BilgiKutusu
            renk={renkler.kartKenari}
            yazi="Bazı telefonlar pil tasarrufu için Koruma Modu’nu durdurabilir. Ayarlar’da Hayat360’ın pil kullanımını “Kısıtlanmamış” yap. Telefon yeniden başlarsa Hayat360’ı bir kez aç."
          >
            <AracDugmesi yazi="Ayarları Aç" ikon="cog" renk={renkler.kartKenari} dokununca={() => Linking.openSettings().catch(() => {})} />
          </BilgiKutusu>
        </>
      ) : null}

      {/* Sunucuda kayıt varsa: kodu paylaşma ve veriyi silme */}
      {kod && !onayAcik ? (
        <>
          <KodPaylasma kod={kod} renk={KORUMA_RENGI} />
          {!silmeSorusuAcik ? (
            <AracDugmesi yazi="Sunucudaki Verimi Sil" ikon="delete" renk={renkler.tehlike} devreDisiMi={bekleniyor} dokununca={() => setSilmeSorusuAcik(true)} />
          ) : (
            <BilgiKutusu renk={renkler.tehlike} yazi="Önce Koruma Modu kapatılır, sonra sunucudaki son konumun silinir. Paylaşım kodun bir daha çalışmaz. Emin misin?">
              <AracDugmesi yazi={bekleniyor ? 'Siliniyor…' : 'Evet, Sil'} ikon="delete" renk={renkler.tehlike} aktifMi devreDisiMi={bekleniyor} dokununca={() => isiYap(korumaVerisiniSil)} />
              <AracDugmesi yazi="Vazgeç" ikon="close" renk={renkler.kartKenari} devreDisiMi={bekleniyor} dokununca={() => setSilmeSorusuAcik(false)} />
            </BilgiKutusu>
          )}
        </>
      ) : null}
    </AracEkrani>
  );
}
