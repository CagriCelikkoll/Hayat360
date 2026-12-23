// Bu dosya tek bir senaryonun ekranını çizer (ör. "Elektrik Kesintisi").
// Üç yerden kullanılır: Acil Durum (acil/[id].js), Ana Sayfa'daki Hızlı Erişim ((anasayfa)/senaryo/[id].js)
// ve Rehber (rehber/senaryo/[id].js). Sadece Rehber'den açılınca "Öncesi" sekmesiyle başlar.
// Hangi senaryonun açılacağını adresteki [id] söyler; geri ok kendi sekmesinin içinde geri gider.

import { useState } from 'react';
import { View, ScrollView, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';

import { senaryoBul } from '../veri/senaryolar';
import kategoriler from '../veri/kategoriler';
import { useHapRengi } from '../araclar/hapRengi';
import { useGeriGit } from '../araclar/geriGit';
import { renkler, bosluklar, koseler } from '../araclar/tema';

import BosEkran from './BosEkran';
import SenaryoUstBar from './SenaryoUstBar';
import SenaryoBasligi from './SenaryoBasligi';
import SekmeButonu from './SekmeButonu';
import YapilacaklarKarti from './YapilacaklarKarti';
import IpucuKutusu from './IpucuKutusu';
import OzelDurumKarti from './OzelDurumKarti';
import KaynakSatiri from './KaynakSatiri';

// Yapılacaklar kartının başlığı sekmeye göre değişir
const kartBasliklari = {
  oncesi: 'Önceden Yapılacaklar',
  durumAni: 'Hemen Yapılacaklar',
  sonrasi: 'Yapılacaklar',
};

// yedekAdres: yığında önceki ekran yoksa geri okun gideceği yer ('/acil', '/rehber' veya '/')
// oncesiyleAc: true ise ekran "Öncesi" sekmesiyle açılır (sadece Rehber'de)
export default function SenaryoEkrani({ yedekAdres, oncesiyleAc }) {
  // Geri ok: aynı sekmenin içinde bir önceki ekrana döner
  const geriGit = useGeriGit(yedekAdres);

  // 1) Adresten senaryonun kimliğini al ve veriden senaryoyu bul
  const { id } = useLocalSearchParams();
  const senaryo = senaryoBul(id);

  // 2) Senaryonun kategorisini bul (rengi ve adı için)
  const kategori = senaryo ? kategoriler.find((k) => k.id === senaryo.kategori) : undefined;
  const renk = kategori ? kategori.renk : renkler.vurgu;

  // 3) Alt menüde bu ekranın sekmesinin hapı bu kategorinin rengini alsın
  useHapRengi(renk);

  // 4) Hangi sekme açık? Acil durumda hep Durum Anı ile başla (yoksa Sonrası)
  let ilkSekme = 'sonrasi';
  if (senaryo && senaryo.durumAni) {
    ilkSekme = 'durumAni';
  }
  if (oncesiyleAc && senaryo && senaryo.oncesi) {
    ilkSekme = 'oncesi';
  }
  const [seciliSekme, setSeciliSekme] = useState(ilkSekme);

  // Senaryo bulunamazsa (yanlış adres) kısa bir mesaj göster
  if (!senaryo) {
    return <BosEkran baslik="Senaryo bulunamadı" aciklama={`"${id}" adında bir senaryo yok.`} />;
  }

  // Seçili sekmenin içeriği (oncesi, durumAni veya sonrasi)
  const icerik = senaryo[seciliSekme];

  return (
    <SafeAreaView style={stiller.ekran} edges={['top']}>
      <ScrollView contentContainerStyle={stiller.icerik}>
        <SenaryoUstBar kategoriAdi={kategori.ad} renk={renk} geriGit={geriGit} />

        {/* Başlık ve özet seçili sekmeden gelir (ör. "Deprem Anında" / "Deprem Sonrası") */}
        <SenaryoBasligi
          ikon={senaryo.ikon}
          baslik={icerik ? icerik.baslik : senaryo.ad}
          ozet={icerik ? icerik.ozet : null}
          renk={renk}
          // Bu sekmeyi biz yazdıysak (kontrolEdilecek: true) başlıkta "Taslak" etiketi çıksın
          taslakMi={icerik ? icerik.kontrolEdilecek === true : false}
        />

        {/* Öncesi / Durum Anı / Sonrası butonları. İçeriği olmayan sekme soluk ve dokunulamaz. */}
        <View style={stiller.sekmeler}>
          <SekmeButonu
            yazi="Öncesi"
            ikon="clipboard-check-outline"
            seciliMi={seciliSekme === 'oncesi'}
            bosMu={senaryo.oncesi === null}
            renk={renk}
            dokununca={() => setSeciliSekme('oncesi')}
          />
          <View style={stiller.butonArasi} />
          <SekmeButonu
            yazi="Durum Anı"
            ikon="lightning-bolt"
            seciliMi={seciliSekme === 'durumAni'}
            bosMu={senaryo.durumAni === null}
            renk={renk}
            dokununca={() => setSeciliSekme('durumAni')}
          />
          <View style={stiller.butonArasi} />
          <SekmeButonu
            yazi="Sonrası"
            ikon="history"
            seciliMi={seciliSekme === 'sonrasi'}
            bosMu={senaryo.sonrasi === null}
            renk={renk}
            dokununca={() => setSeciliSekme('sonrasi')}
          />
        </View>

        {/* Sekmenin içeriği varsa kartları çiz */}
        {icerik ? (
          <>
            {/* Çizim yalnız Durum Anı'nda, görseli olan senaryoda. Diğer sekmelerde yok. */}
            {seciliSekme === 'durumAni' && icerik.gorsel ? (
              <View style={stiller.gorselCerceve}>
                {/* Çerçeve 16:9 oranını tutar. Resim mutlak durur; yoksa dosyanın
                    kendi piksel yüksekliği kutuyu uzatır. */}
                <Image
                  source={icerik.gorsel}
                  style={stiller.gorsel}
                  resizeMode="cover"
                  accessible
                  accessibilityLabel={senaryo.ad + ' anında yapılması gereken hareketi gösteren çizim'}
                />
              </View>
            ) : null}

            <YapilacaklarKarti
              baslik={kartBasliklari[seciliSekme]}
              maddeler={icerik.yapilacaklar}
              renk={renk}
            />

            {/* Yeşil ve kırmızı kutular yan yana */}
            <View style={stiller.ipuclari}>
              <IpucuKutusu tur="guvenli" maddeler={icerik.guvenliIpuclari} />
              <View style={stiller.sekmeArasi} />
              <IpucuKutusu tur="tehlike" maddeler={icerik.kacinilmasiGerekenler} />
            </View>

            <OzelDurumKarti
              ikon={icerik.ozelDurum.ikon}
              baslik={icerik.ozelDurum.baslik}
              aciklama={icerik.ozelDurum.aciklama}
              renk={renk}
            />

            <KaynakSatiri kaynak={icerik.kaynak} />
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.arkaPlan,
  },
  icerik: {
    paddingHorizontal: bosluklar.buyuk,
    paddingBottom: bosluklar.cokBuyuk,
  },
  sekmeler: {
    flexDirection: 'row', // Üç sekme butonu yan yana
    marginTop: bosluklar.buyuk,
  },
  gorselCerceve: {
    width: '100%', // Kartlarla aynı: ekranın içerik genişliği
    aspectRatio: 16 / 9,
    borderRadius: koseler.kart, // 16
    overflow: 'hidden', // Yuvarlak köşe resmin taşan yerini keser
    marginTop: bosluklar.buyuk,
    backgroundColor: renkler.kart,
  },
  gorsel: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  butonArasi: {
    width: bosluklar.kucuk, // Üç buton dar telefona sığsın diye daha küçük boşluk
  },
  sekmeArasi: {
    width: bosluklar.orta, // Yan yana iki öğe arasındaki boşluk
  },
  ipuclari: {
    flexDirection: 'row',
    marginTop: bosluklar.buyuk,
  },
});
