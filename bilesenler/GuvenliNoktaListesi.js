// Bu dosya Güvenli Noktaya Git ekranındaki kayıtlı nokta listesini çizer.
// Her satırda türün ikonu, ad ve silme düğmesi vardır. Liste boşsa kısa bir açıklama gösterilir.

import { View, Text, Pressable, Alert, Platform, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar, koseler } from '../araclar/tema';
import { noktaTurunuBul } from '../araclar/depolama';
import AracDugmesi from './AracDugmesi';

const BOS_YAZI =
  'Ev, aile buluşma noktası ve mahallendeki toplanma alanına gidip konumlarını kaydet. Afet anında internet olmadan yolu gösterir.';

export default function GuvenliNoktaListesi({ noktalar, renk, kaydediliyor, onSec, onSil, onYeni }) {
  function silmeyiSor(nokta) {
    const soru = '“' + nokta.ad + '” silinsin mi?';
    // react-native-web'de Alert.alert boştur; tarayıcının kendi sorusunu kullanırız.
    if (Platform.OS === 'web') {
      if (window.confirm(soru)) {
        onSil(nokta.id);
      }
      return;
    }
    Alert.alert('Noktayı sil', soru, [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => onSil(nokta.id) },
    ]);
  }

  return (
    <View>
      {noktalar.length === 0 ? (
        <Text style={stiller.bosYazi}>{BOS_YAZI}</Text>
      ) : (
        noktalar.map((nokta) => {
          const tur = noktaTurunuBul(nokta.tur);
          return (
            <View key={nokta.id} style={stiller.satir}>
              <Pressable onPress={() => onSec(nokta)} style={stiller.secilebilir}>
                <View style={[stiller.ikonKutusu, { backgroundColor: renk }]}>
                  <MaterialCommunityIcons name={tur.ikon} size={26} color={renkler.yazi} />
                </View>
                <View style={stiller.yaziAlani}>
                  <Text style={stiller.ad}>{nokta.ad}</Text>
                  <Text style={stiller.tur}>{tur.ad}</Text>
                </View>
              </Pressable>
              <Pressable onPress={() => silmeyiSor(nokta)} hitSlop={8} style={stiller.sil}>
                <MaterialCommunityIcons name="trash-can-outline" size={24} color={renkler.tehlike} />
              </Pressable>
            </View>
          );
        })
      )}

      <AracDugmesi
        yazi={kaydediliyor ? 'Konum alınıyor…' : 'Bulunduğum Yeri Kaydet'}
        ikon="crosshairs-gps"
        renk={renk}
        aktifMi={!kaydediliyor}
        devreDisiMi={kaydediliyor}
        dokununca={onYeni}
      />
    </View>
  );
}

const stiller = StyleSheet.create({
  bosYazi: {
    color: renkler.ikincilYazi,
    fontSize: yaziBoyutlari.normal,
    lineHeight: 22,
    marginTop: bosluklar.buyuk,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderColor: renkler.kartKenari,
    borderWidth: 1,
    borderRadius: koseler.kart,
    marginTop: bosluklar.orta,
    paddingRight: bosluklar.kucuk,
  },
  secilebilir: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: bosluklar.orta,
    paddingLeft: bosluklar.orta,
  },
  ikonKutusu: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yaziAlani: { flex: 1, marginLeft: bosluklar.orta },
  ad: { color: renkler.yazi, fontSize: yaziBoyutlari.orta, fontWeight: 'bold' },
  tur: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.kucuk, marginTop: 2 },
  sil: { padding: bosluklar.orta },
});
