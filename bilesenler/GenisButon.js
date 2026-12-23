// Bu dosya Ana Sayfa'daki tam genişlikte butonu çizer: solda ikon, sağda ad ve kısa açıklama.
// "Güvenli Noktaya Git", "Koruma Modu" ve "Yakınımı Gör" bu butonu kullanır.

import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar, koseler } from '../araclar/tema';

export default function GenisButon({ ad, aciklama, ikon, renk, dokununca }) {
  return (
    <Pressable onPress={dokununca} style={[stiller.buton, { borderColor: renk }]}>
      <MaterialCommunityIcons name={ikon} size={34} color={renk} />
      <View style={stiller.yazilar}>
        <Text style={stiller.ad}>{ad}</Text>
        <Text style={stiller.aciklama}>{aciklama}</Text>
      </View>
    </Pressable>
  );
}

const stiller = StyleSheet.create({
  buton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderWidth: 1.5,
    borderRadius: koseler.kart,
    padding: bosluklar.buyuk,
    marginTop: bosluklar.orta,
  },
  yazilar: { flex: 1, marginLeft: bosluklar.orta },
  ad: { color: renkler.yazi, fontSize: yaziBoyutlari.orta, fontWeight: 'bold' },
  aciklama: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.kucuk, marginTop: 2 },
});
