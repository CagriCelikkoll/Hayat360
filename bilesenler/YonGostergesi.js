// Bu dosya seçilen güvenli noktaya giden oku, mesafeyi ve yön kelimesini çizer.
// Ok, hedefin açısı ile telefonun baktığı açının farkı kadar döner.
// Pusula yoksa (ör. web) ok dönmez; mesafe ve yön kelimesi yine gösterilir.

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar } from '../araclar/tema';
import { mesafeMetre, yonAcisi, yonKelimesi, aciFarki, mesafeYazisi } from '../araclar/konumHesap';
import { haritadaAc } from '../araclar/konum';
import AracDugmesi from './AracDugmesi';

const WEB_PUSULA_YAZISI =
  'Bu tarayıcıda pusula sensörü yok. Mesafe ve yön kelimesi (kuzey, doğu…) yine hesaplanır. Okun telefonun baktığı yöne göre dönmesi, pusulası olan telefonda çalışır.';

export default function YonGostergesi({
  hedef,
  konum,
  telefonAcisi,
  pusulaMesaji,
  pusulaWebdeYok,
  renk,
  onKaydet,
}) {
  const [haritaMesaji, setHaritaMesaji] = useState('');

  async function haritayaBasildi() {
    setHaritaMesaji('');
    const sonuc = await haritadaAc(hedef.enlem, hedef.boylam);
    if (!sonuc.basarili && sonuc.mesaj) {
      setHaritaMesaji(sonuc.mesaj);
    }
  }

  let mesafeSatiri = 'Konumun aranıyor…';
  let yonSatiri = '';
  let okAcisi = 0;
  let okGorunsun = false;
  let vardin = false;

  // Konum gelince mesafe ve yönü hesapla. Hesap internetsizdir, sadece iki sayı yeter.
  if (konum) {
    const metre = mesafeMetre(konum.enlem, konum.boylam, hedef.enlem, hedef.boylam);
    const hedefAci = yonAcisi(konum.enlem, konum.boylam, hedef.enlem, hedef.boylam);
    mesafeSatiri = mesafeYazisi(metre);
    vardin = metre < 15;
    if (!vardin) {
      yonSatiri = yonKelimesi(hedefAci);
    }
    // Pusula varsa: hedefin açısı − telefonun açısı. Yoksa oku çizme (yanlış yön göstermesin).
    if (telefonAcisi !== null && telefonAcisi !== undefined) {
      okAcisi = aciFarki(hedefAci, telefonAcisi);
      okGorunsun = true;
    }
  }

  let dogrulukYazisi = '';
  if (konum && konum.dogruluk !== null && konum.dogruluk !== undefined && Number.isFinite(Number(konum.dogruluk))) {
    dogrulukYazisi = '±' + Math.round(Number(konum.dogruluk)) + ' m';
  }

  return (
    <View style={stiller.kutu}>
      <Text style={stiller.hedefAd}>{hedef.ad}</Text>

      {okGorunsun ? (
        <View style={[stiller.okCemberi, { borderColor: renk }]}>
          {/* navigation ikonu yukarı bakar. Döndürme, telefonun önü ile hedef arasındaki farktır. */}
          <View style={{ transform: [{ rotate: okAcisi + 'deg' }] }}>
            <MaterialCommunityIcons name={vardin ? 'check-bold' : 'navigation'} size={120} color={renk} />
          </View>
        </View>
      ) : (
        <View style={[stiller.okCemberi, { borderColor: renkler.kartKenari }]}>
          <MaterialCommunityIcons name="compass-off" size={72} color={renkler.ikincilYazi} />
        </View>
      )}

      <Text style={[stiller.mesafe, { color: vardin ? renk : renkler.yazi }]}>{mesafeSatiri}</Text>
      {yonSatiri !== '' ? <Text style={stiller.yon}>{yonSatiri}</Text> : null}
      {vardin ? <Text style={stiller.kucuk}>15 metreden yakınsın.</Text> : null}
      {dogrulukYazisi !== '' ? <Text style={stiller.kucuk}>{dogrulukYazisi}</Text> : null}

      {okGorunsun && !vardin ? (
        <Text style={stiller.kucuk}>Ok, telefonunun baktığı yöne göre döner. Dümdüz gitmek için oku yukarı getir.</Text>
      ) : null}

      {pusulaWebdeYok ? <Text style={stiller.ipucu}>{WEB_PUSULA_YAZISI}</Text> : null}
      {!pusulaWebdeYok && pusulaMesaji ? <Text style={stiller.ipucu}>{pusulaMesaji}</Text> : null}

      <Pressable onPress={haritayaBasildi} style={stiller.haritaButonu}>
        <MaterialCommunityIcons name="map-outline" size={18} color={renkler.ikincilYazi} />
        <Text style={stiller.haritaYazi}>İnternet varsa haritada aç</Text>
      </Pressable>
      {haritaMesaji !== '' ? <Text style={stiller.kucuk}>{haritaMesaji}</Text> : null}

      {hedef.gecici ? (
        <AracDugmesi yazi="Kaydet" ikon="content-save" renk={renk} aktifMi dokununca={onKaydet} />
      ) : null}
    </View>
  );
}

const stiller = StyleSheet.create({
  kutu: { alignItems: 'center', paddingBottom: bosluklar.cokBuyuk },
  hedefAd: {
    color: renkler.yazi,
    fontSize: yaziBoyutlari.buyuk,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: bosluklar.buyuk,
  },
  okCemberi: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: bosluklar.cokBuyuk,
    backgroundColor: renkler.kart,
  },
  mesafe: {
    fontSize: 48,
    fontWeight: 'bold',
    marginTop: bosluklar.buyuk,
    textAlign: 'center',
  },
  yon: {
    color: renkler.yazi,
    fontSize: yaziBoyutlari.baslik,
    fontWeight: '600',
    marginTop: bosluklar.kucuk,
  },
  kucuk: {
    color: renkler.ikincilYazi,
    fontSize: yaziBoyutlari.kucuk,
    textAlign: 'center',
    marginTop: bosluklar.kucuk,
    paddingHorizontal: bosluklar.buyuk,
  },
  ipucu: {
    color: renkler.taslak,
    fontSize: yaziBoyutlari.normal,
    textAlign: 'center',
    marginTop: bosluklar.orta,
    paddingHorizontal: bosluklar.buyuk,
  },
  haritaButonu: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: bosluklar.cokBuyuk,
    paddingVertical: bosluklar.kucuk,
  },
  haritaYazi: {
    color: renkler.ikincilYazi,
    fontSize: yaziBoyutlari.kucuk,
    marginLeft: bosluklar.kucuk,
    textDecorationLine: 'underline',
  },
});
