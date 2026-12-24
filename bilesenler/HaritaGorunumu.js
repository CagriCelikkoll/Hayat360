// Bu dosya haritanın kendisini çizer: koyu harita, "ben buradayım" noktası ve zorunlu kaynak yazısı.
// haritaGoster false iken internet istemeyen boş bir zemin yüklenir (açılışta ve indirme sırasında).
// ortuYazisi doluysa harita yerine o yazı görünür (ör. "Bu bölge indirilmedi").

import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { renkler, yaziBoyutlari, bosluklar, koseler } from '../araclar/tema';
import { haritaKutuphanesi, STIL_ADRESI } from '../araclar/cevrimdisiHarita';

// Sadece düz renkten oluşan harita stili: hiçbir adres içermez, yani internete çıkamaz
const BOS_STIL = {
  version: 8,
  sources: {},
  layers: [{ id: 'zemin', type: 'background', paint: { 'background-color': renkler.arkaPlan } }],
};

const KONUM_NOKTASI = {
  'circle-radius': 9,
  'circle-color': '#4EA6FD',
  'circle-stroke-width': 3,
  'circle-stroke-color': '#FFFFFF',
};

export default function HaritaGorunumu({ haritaGoster, konum, hedef, ortuYazisi, stilYuklendi, yuklenemedi, merkezDegisti }) {
  // Kütüphanedeki adı "Map"; JavaScript'in kendi Map'iyle karışmasın diye adını değiştiriyoruz
  const { Map: HaritaCizimi, Camera, GeoJSONSource, Layer } = haritaKutuphanesi();
  const kamera = useRef(null);

  // Yeni bir hedef verilince haritayı oraya götür
  useEffect(() => {
    if (hedef && kamera.current) {
      kamera.current.jumpTo({ center: [hedef.boylam, hedef.enlem], zoom: 13 }).catch(() => {});
    }
  }, [hedef]);

  return (
    <View style={stiller.kutu}>
      <HaritaCizimi
        style={stiller.harita}
        mapStyle={haritaGoster ? STIL_ADRESI : BOS_STIL}
        logo={false}
        touchRotate={false} // Yukarısı hep kuzey olsun
        touchPitch={false}
        onDidFinishLoadingStyle={stilYuklendi}
        onDidFailLoadingMap={yuklenemedi}
        onRegionDidChange={(olay) => {
          const merkez = olay.nativeEvent.center; // [boylam, enlem]: kütüphane önce boylamı verir
          if (merkez) {
            merkezDegisti({ enlem: merkez[1], boylam: merkez[0] });
          }
        }}
      >
        <Camera ref={kamera} minZoom={10} maxZoom={18} />
        {haritaGoster && konum ? (
          <GeoJSONSource id="konumum" data={{ type: 'Point', coordinates: [konum.boylam, konum.enlem] }}>
            <Layer id="konumum-noktasi" type="circle" paint={KONUM_NOKTASI} />
          </GeoJSONSource>
        ) : null}
      </HaritaCizimi>

      {/* pointerEvents="none": yazının üstünden de harita kaydırılabilsin */}
      {ortuYazisi !== '' ? (
        <View style={stiller.ortu} pointerEvents="none">
          <Text style={stiller.ortuYazisi}>{ortuYazisi}</Text>
        </View>
      ) : null}

      {/* Harita verisinin kaynağını yazmak lisans gereği zorunludur; çevrilmeden yazılır */}
      <Text style={stiller.kaynak}>OpenFreeMap © OpenMapTiles Data from OpenStreetMap</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  kutu: {
    flex: 1,
    borderRadius: koseler.kart,
    borderWidth: 1,
    borderColor: renkler.kartKenari,
    overflow: 'hidden',
    backgroundColor: renkler.kart,
  },
  harita: { flex: 1 },
  ortu: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    padding: bosluklar.cokBuyuk,
    backgroundColor: renkler.kart,
  },
  ortuYazisi: { color: renkler.yazi, fontSize: yaziBoyutlari.orta, fontWeight: 'bold', textAlign: 'center' },
  kaynak: {
    color: renkler.ikincilYazi,
    backgroundColor: renkler.arkaPlan,
    fontSize: 11,
    textAlign: 'center',
    paddingVertical: bosluklar.cokKucuk,
  },
});
