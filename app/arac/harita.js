// Bu dosya "Çevrimdışı Harita" ekranıdır: bulunduğun 20x20 km'yi indirir, internet yokken gösterir, siler.
// Ekranın dört aşaması var:
//   aciliyor -> boş harita yüklenir, kütüphanenin interneti kapatılır, inmiş bölgeler okunur
//   goster   -> inmiş harita internetsiz gösterilir
//   bosalt   -> indirmeden önce harita boş zemine alınır (gösterilen harita internete çıkmasın)
//   indir    -> internet açılır, bölge iner, internet tekrar kapanır

import { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';

import { renkler, yaziBoyutlari, bosluklar } from '../../araclar/tema';
import { yonuIzlemeyiBaslat } from '../../araclar/yonTakibi';
import { kutuIcindeMi } from '../../araclar/haritaHesap';
import { haritaKutuphanesi, bolgeleriHazirla, bolgeIndir, bolgeSil, indirmeyiDurdur } from '../../araclar/cevrimdisiHarita';

import SenaryoUstBar from '../../bilesenler/SenaryoUstBar';
import BilgiKutusu from '../../bilesenler/BilgiKutusu';
import AracDugmesi from '../../bilesenler/AracDugmesi';
import HaritaGorunumu from '../../bilesenler/HaritaGorunumu';
import HaritaIndirmeKarti from '../../bilesenler/HaritaIndirmeKarti';
import HaritaHatasi from '../../bilesenler/HaritaHatasi';

const HARITA_RENGI = renkler.guvenli;
const YUKLEME_SINIRI = 15000; // Harita 15 saniyede yüklenmezse mesaj göster

// expo-router bu ekranda hata olursa ekranın yerine bunu çizer; diğer ekranlar etkilenmez
export function ErrorBoundary({ retry }) {
  return <HaritaHatasi mesaj="Harita açılamadı. Uygulamanın diğer özellikleri çalışmaya devam eder." tekrarDene={retry} />;
}

export default function HaritaEkrani() {
  // Expo Go'da ve web'de harita kütüphanesi yoktur
  if (!haritaKutuphanesi()) {
    return <HaritaHatasi mesaj="Bu özellik yüklenen APK sürümünde çalışır." />;
  }
  return <HaritaIcerigi />;
}

function HaritaIcerigi() {
  const router = useRouter();
  const [asama, setAsama] = useState('aciliyor');
  const [bolgeler, setBolgeler] = useState([]);
  const [konum, setKonum] = useState(null);
  const [konumHatasi, setKonumHatasi] = useState('');
  const [hedef, setHedef] = useState(null); // Haritanın gideceği yer
  const [bakilanYer, setBakilanYer] = useState(null); // Haritanın ortası
  const [ilerleme, setIlerleme] = useState(null); // { yuzde, boyut }
  const [mesaj, setMesaj] = useState(null); // { basarili, yazi }
  const [stilBekleniyor, setStilBekleniyor] = useState(true);
  const hazirlikBasladi = useRef(false);
  const konumaGidildi = useRef(false);

  const haritaGoster = asama === 'goster' && bolgeler.length > 0;

  // Konumu sadece ekran açıkken izle. Pusula bu ekranda kullanılmıyor.
  useFocusEffect(
    useCallback(() => {
      return yonuIzlemeyiBaslat({
        konumGelince: (yeniKonum) => {
          setKonum(yeniKonum);
          setKonumHatasi('');
        },
        hataOlunca: (yazi) => setKonumHatasi(yazi),
        pusulaGelince: () => {},
      });
    }, [])
  );

  // Ekrandan çıkılırsa indirme dursun ve internet kapansın
  useEffect(() => {
    return () => indirmeyiDurdur('Ekrandan çıkıldı.');
  }, []);

  // Harita (stil) belirli sürede yüklenmezse boş ekran bırakma, haber ver
  useEffect(() => {
    if (!stilBekleniyor) {
      return undefined;
    }
    const zamanlayici = setTimeout(haritaYuklenemedi, YUKLEME_SINIRI);
    return () => clearTimeout(zamanlayici);
  }, [stilBekleniyor]);

  // Harita ile boş zemin arasında geçilince yeni stilin yüklenmesini bekle
  useEffect(() => {
    setStilBekleniyor(true);
  }, [haritaGoster]);

  // İlk açılışta konuma git; konum henüz yoksa en son inen bölgeyi göster
  useEffect(() => {
    if (asama !== 'goster' || konumaGidildi.current) {
      return;
    }
    if (konum) {
      konumaGidildi.current = true;
      haritayiGotur(konum);
    } else if (bolgeler.length > 0) {
      haritayiGotur(bolgeler[0].merkez);
    }
  }, [asama, konum, bolgeler]);

  function haritayiGotur(yer) {
    setHedef({ enlem: yer.enlem, boylam: yer.boylam });
    setBakilanYer({ enlem: yer.enlem, boylam: yer.boylam });
  }

  function haritaYuklenemedi() {
    setMesaj({ basarili: false, yazi: 'Harita yüklenemedi. Ekrandan çıkıp tekrar gir; düzelmezse haritayı silip yeniden indir.' });
    setAsama((onceki) => (onceki === 'bosalt' ? 'goster' : onceki)); // Düğmeler kilitli kalmasın
  }

  // Harita (ya da boş zemin) yüklenince çalışır; aşamaya göre sıradaki işi başlatır
  async function stilYuklendi() {
    setStilBekleniyor(false);
    if (asama === 'aciliyor' && !hazirlikBasladi.current) {
      hazirlikBasladi.current = true;
      try {
        setBolgeler(await bolgeleriHazirla());
      } catch (hata) {
        setMesaj({ basarili: false, yazi: 'İnmiş haritalar okunamadı. Ekrandan çıkıp tekrar gir.' });
      }
      setAsama('goster');
    } else if (asama === 'bosalt') {
      indirmeyiBaslat();
    }
  }

  function indirBasildi() {
    setMesaj(null);
    if (haritaGoster) {
      setAsama('bosalt'); // Boş zemin yüklenince stilYuklendi indirmeyi başlatır
    } else {
      indirmeyiBaslat(); // Zaten boş zemin var
    }
  }

  async function indirmeyiBaslat() {
    setAsama('indir');
    setIlerleme({ yuzde: 0, boyut: 0 });
    const sonuc = await bolgeIndir(konum, setIlerleme);
    if (sonuc.basarili) {
      setBolgeler(sonuc.bolgeler);
      haritayiGotur(konum);
      setMesaj({ basarili: true, yazi: 'Harita indi. Artık internet olmadan da açılır.' });
    } else {
      setMesaj({ basarili: false, yazi: sonuc.mesaj });
    }
    setIlerleme(null);
    setAsama('goster');
  }

  async function sil(id) {
    const sonuc = await bolgeSil(id);
    setBolgeler(sonuc.bolgeler);
    setMesaj({ basarili: sonuc.basarili, yazi: sonuc.basarili ? 'Harita silindi.' : 'Harita silinemedi. Tekrar dene.' });
  }

  function geriGit() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  // Haritanın üstünü kaplayan yazı. Boşsa harita görünür.
  let ortuYazisi = '';
  if (asama === 'aciliyor') {
    ortuYazisi = 'Harita hazırlanıyor…';
  } else if (asama !== 'goster') {
    ortuYazisi = 'Harita indiriliyor…';
  } else if (!bakilanYer || !bolgeler.some((bolge) => kutuIcindeMi(bolge.kutu, bakilanYer))) {
    ortuYazisi = 'Bu bölge indirilmedi';
  }

  return (
    <SafeAreaView style={stiller.ekran} edges={['top', 'bottom']}>
      <SenaryoUstBar kategoriAdi="Çevrimdışı Harita" renk={HARITA_RENGI} geriGit={geriGit} internetliMi={asama === 'indir'} />
      <HaritaGorunumu
        haritaGoster={haritaGoster}
        konum={konum}
        hedef={hedef}
        ortuYazisi={ortuYazisi}
        stilYuklendi={stilYuklendi}
        yuklenemedi={haritaYuklenemedi}
        merkezDegisti={setBakilanYer}
      />
      <Text style={stiller.uyari}>Harita yıkılan binaları ve kapanan yolları göstermez.</Text>

      <ScrollView style={stiller.altKisim}>
        {mesaj ? <BilgiKutusu renk={mesaj.basarili ? renkler.guvenli : renkler.tehlike} yazi={mesaj.yazi} /> : null}
        {konumHatasi !== '' ? <BilgiKutusu renk={renkler.tehlike} yazi={konumHatasi} /> : null}
        {konum && asama === 'goster' ? (
          <AracDugmesi yazi="Konumuma Git" ikon="crosshairs-gps" renk={HARITA_RENGI} dokununca={() => haritayiGotur(konum)} />
        ) : null}
        <HaritaIndirmeKarti
          renk={HARITA_RENGI}
          bolgeler={bolgeler}
          ilerleme={ilerleme}
          konumVar={konum !== null}
          mesgul={asama !== 'goster'}
          onIndir={indirBasildi}
          onIptal={() => indirmeyiDurdur('İndirme iptal edildi.')}
          onGoster={(bolge) => haritayiGotur(bolge.merkez)}
          onSil={sil}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renkler.arkaPlan, paddingHorizontal: bosluklar.buyuk },
  uyari: { color: renkler.taslak, fontSize: yaziBoyutlari.kucuk, textAlign: 'center', marginTop: bosluklar.kucuk },
  altKisim: { flexGrow: 0, maxHeight: '45%', marginBottom: bosluklar.kucuk },
});
