// Bu dosya "Güvenli Noktaya Git" ekranıdır.
// Kayıtlı noktalar listelenir; birine dokununca büyük bir ok o noktanın yönünü gösterir.
// Konum GPS uydusundan, telefonun baktığı yön pusula sensöründen okunur. İkisi de internet istemez.
// Ekrandan çıkınca (veya listeye dönünce) takip durur; pil boşuna harcanmasın.

import { useState, useRef, useCallback } from 'react';
import { View, Text, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';

import { renkler, yaziBoyutlari, bosluklar } from '../../araclar/tema';
import { konumuAyrintiliAl } from '../../araclar/konum';
import { yonuIzlemeyiBaslat } from '../../araclar/yonTakibi';
import {
  EN_FAZLA_GUVENLI_NOKTA,
  guvenliNoktalariOku,
  guvenliNoktaEkle,
  guvenliNoktaSil,
} from '../../araclar/depolama';

import SenaryoUstBar from '../../bilesenler/SenaryoUstBar';
import BilgiKutusu from '../../bilesenler/BilgiKutusu';
import GuvenliNoktaListesi from '../../bilesenler/GuvenliNoktaListesi';
import NoktaKayitFormu from '../../bilesenler/NoktaKayitFormu';
import YonGostergesi from '../../bilesenler/YonGostergesi';

const PUSULA_RENGI = '#1ECB6B'; // Güvenli yeşil

// Mesajdan gelen ?enlem=&boylam= adresini hedefe çevirir. Adres yoksa null.
function adrestenHedef(params) {
  const enlemYazi = Array.isArray(params.enlem) ? params.enlem[0] : params.enlem;
  const boylamYazi = Array.isArray(params.boylam) ? params.boylam[0] : params.boylam;
  const adYazi = Array.isArray(params.ad) ? params.ad[0] : params.ad;
  const enlem = Number(enlemYazi);
  const boylam = Number(boylamYazi);
  if (!enlemYazi || !boylamYazi || !Number.isFinite(enlem) || !Number.isFinite(boylam)) {
    return null;
  }
  const ad = typeof adYazi === 'string' && adYazi.trim() !== '' ? adYazi : 'Gelen konum';
  return {
    anahtar: String(enlemYazi) + ',' + String(boylamYazi),
    hedef: { ad: ad, tur: 'diger', enlem: enlem, boylam: boylam, gecici: true },
  };
}

export default function PusulaEkrani() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const ilkAdres = adrestenHedef(params);

  const [mod, setMod] = useState(ilkAdres ? 'yon' : 'liste'); // 'liste' | 'kayit' | 'yon'
  const [noktalar, setNoktalar] = useState([]);
  const [hedef, setHedef] = useState(ilkAdres ? ilkAdres.hedef : null); // gecici: true ise henüz kaydedilmemiş
  const [listedenAcildi, setListedenAcildi] = useState(false);
  const [kayitKonum, setKayitKonum] = useState(null); // Formun kaydedeceği GPS
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [listeMesaji, setListeMesaji] = useState('');

  const [konum, setKonum] = useState(null); // { enlem, boylam, dogruluk }
  const [konumHatasi, setKonumHatasi] = useState('');
  const [telefonAcisi, setTelefonAcisi] = useState(null);
  const [pusulaMesaji, setPusulaMesaji] = useState('');
  // Aynı koordinatla ekran tekrar odaklanınca kullanıcıyı yön ekranına zorlamayalım
  const uygulananKonum = useRef(ilkAdres ? ilkAdres.anahtar : '');

  // Listeyi her gelişte telefondan oku. Mesajdan yeni bir koordinat geldiyse yön ekranını aç.
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      guvenliNoktalariOku().then((liste) => {
        if (!iptal) setNoktalar(liste);
      });

      const adres = adrestenHedef(params);
      if (adres && adres.anahtar !== uygulananKonum.current) {
        uygulananKonum.current = adres.anahtar;
        setHedef(adres.hedef);
        setListedenAcildi(false);
        setMod('yon');
      }

      return () => {
        iptal = true;
      };
    }, [params.enlem, params.boylam, params.ad])
  );

  // Yön ekranındayken GPS ve pusulayı izle. Listeye dönünce veya ekrandan çıkınca bırak.
  useFocusEffect(
    useCallback(() => {
      if (mod !== 'yon') {
        return undefined;
      }

      setKonum(null);
      setKonumHatasi('');
      setTelefonAcisi(null);
      // Web'de pusula yok; GPS beklemeden açıklamayı göster, ekran çökmesin
      setPusulaMesaji(Platform.OS === 'web' ? 'web' : '');

      const durdur = yonuIzlemeyiBaslat({
        konumGelince: (yeniKonum) => setKonum(yeniKonum),
        hataOlunca: (mesaj) => setKonumHatasi(mesaj),
        pusulaGelince: (aci, mesaj) => {
          if (aci !== null && aci !== undefined) {
            setTelefonAcisi(aci);
          }
          setPusulaMesaji(mesaj || '');
        },
      });

      return durdur;
    }, [mod])
  );

  function geriGit() {
    if (mod === 'kayit') {
      setMod(hedef ? 'yon' : 'liste');
      return;
    }
    if (mod === 'yon' && listedenAcildi) {
      setMod('liste');
      setHedef(null);
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function noktayiSec(nokta) {
    setListeMesaji('');
    setListedenAcildi(true);
    setHedef(nokta);
    setMod('yon');
  }

  async function noktayiSil(id) {
    const kalan = await guvenliNoktaSil(id);
    setNoktalar(kalan);
  }

  async function bulundugumYeriKaydet() {
    setListeMesaji('');
    if (noktalar.length >= EN_FAZLA_GUVENLI_NOKTA) {
      setListeMesaji('En fazla 10 nokta kaydedebilirsin. Yeni eklemek için birini sil.');
      return;
    }
    setKaydediliyor(true);
    const sonuc = await konumuAyrintiliAl();
    setKaydediliyor(false);
    if (!sonuc.basarili) {
      setListeMesaji(sonuc.mesaj);
      return;
    }
    setKayitKonum({ enlem: sonuc.enlem, boylam: sonuc.boylam, ad: '', tur: 'ev' });
    setMod('kayit');
  }

  function geciciyiKaydetmeyeAc() {
    setKayitKonum({ enlem: hedef.enlem, boylam: hedef.boylam, ad: hedef.ad, tur: 'diger' });
    setMod('kayit');
  }

  async function kaydiTamamla(ad, tur) {
    const sonuc = await guvenliNoktaEkle({
      ad: ad,
      tur: tur,
      enlem: kayitKonum.enlem,
      boylam: kayitKonum.boylam,
    });
    if (!sonuc.basarili) {
      return sonuc.mesaj;
    }
    setNoktalar(sonuc.noktalar);
    setHedef(sonuc.nokta);
    setListedenAcildi(true);
    setMod('yon');
  }

  const pusulaWebdeYok = pusulaMesaji === 'web';

  return (
    <SafeAreaView style={stiller.ekran} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={stiller.icerik}>
        <SenaryoUstBar kategoriAdi="Güvenli Noktaya Git" renk={PUSULA_RENGI} geriGit={geriGit} />

        {mod === 'liste' ? (
          <View>
            <Text style={stiller.baslik}>Kayıtlı noktalar</Text>
            <GuvenliNoktaListesi
              noktalar={noktalar}
              renk={PUSULA_RENGI}
              kaydediliyor={kaydediliyor}
              onSec={noktayiSec}
              onSil={noktayiSil}
              onYeni={bulundugumYeriKaydet}
            />
            {listeMesaji !== '' ? <BilgiKutusu renk={renkler.tehlike} yazi={listeMesaji} /> : null}
          </View>
        ) : null}

        {mod === 'kayit' && kayitKonum ? (
          <NoktaKayitFormu
            key={kayitKonum.enlem + ',' + kayitKonum.boylam + ',' + kayitKonum.ad}
            renk={PUSULA_RENGI}
            baslangicAd={kayitKonum.ad}
            baslangicTur={kayitKonum.tur}
            enlem={kayitKonum.enlem}
            boylam={kayitKonum.boylam}
            onKaydet={kaydiTamamla}
            onVazgec={() => setMod(hedef ? 'yon' : 'liste')}
          />
        ) : null}

        {mod === 'yon' && hedef ? (
          <View>
            {konumHatasi !== '' ? <BilgiKutusu renk={renkler.tehlike} yazi={konumHatasi} /> : null}
            <YonGostergesi
              hedef={hedef}
              konum={konum}
              telefonAcisi={telefonAcisi}
              pusulaMesaji={pusulaWebdeYok ? '' : pusulaMesaji}
              pusulaWebdeYok={pusulaWebdeYok}
              renk={PUSULA_RENGI}
              onKaydet={geciciyiKaydetmeyeAc}
            />
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renkler.arkaPlan },
  icerik: { paddingHorizontal: bosluklar.buyuk, paddingBottom: bosluklar.cokBuyuk },
  baslik: {
    color: renkler.yazi,
    fontSize: yaziBoyutlari.buyuk,
    fontWeight: 'bold',
    marginTop: bosluklar.buyuk,
  },
});
