// Bu dosya harita ekranının alt kısmını çizer: indirme düğmesi, ilerleme, inmiş bölgeler ve silme.
// İndirme düğmesinin üstünde, indirirken hangi bilginin internete gittiği yazar.

import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar, koseler } from '../araclar/tema';
import { EN_FAZLA_BOLGE } from '../araclar/cevrimdisiHarita';
import { boyutYazisi } from '../araclar/haritaHesap';
import { saatYazisi } from '../araclar/zaman';
import AracDugmesi from './AracDugmesi';

const GIZLILIK_YAZISI =
  'İndirme internet ister (yaklaşık 5–25 MB). İndirirken internet adresin (IP) ve seçilen bölge harita servisine ' +
  '(OpenFreeMap ve kullandığı Cloudflare) gider. Haritaya bakarken internet kullanılmaz.';

export default function HaritaIndirmeKarti({ renk, bolgeler, ilerleme, konumVar, mesgul, onIndir, onIptal, onGoster, onSil }) {
  function silmeyiSor(bolge) {
    Alert.alert('Haritayı sil', 'Bu bölgenin haritası silinsin mi? Tekrar indirmek için internet gerekir.', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => onSil(bolge.id) },
    ]);
  }

  // İndirme sürerken sadece ilerleme ve iptal görünür
  if (ilerleme) {
    return (
      <View style={stiller.kart}>
        <Text style={stiller.baslik}>
          İndiriliyor: %{ilerleme.yuzde} ({boyutYazisi(ilerleme.boyut)})
        </Text>
        <View style={stiller.cubuk}>
          <View style={[stiller.dolu, { width: ilerleme.yuzde + '%', backgroundColor: renk }]} />
        </View>
        <Text style={stiller.yazi}>Bitene kadar bu ekranda kal.</Text>
        <AracDugmesi yazi="İptal" ikon="close" renk={renkler.tehlike} dokununca={onIptal} />
      </View>
    );
  }

  const listeDolu = bolgeler.length >= EN_FAZLA_BOLGE;
  let dugmeYazisi = 'Bu Bölgeyi İndir (20×20 km)';
  if (listeDolu) {
    dugmeYazisi = 'En fazla 3 bölge';
  } else if (!konumVar) {
    dugmeYazisi = 'Konum bekleniyor…';
  }

  return (
    <View>
      {bolgeler.map((bolge) => (
        <View key={bolge.id} style={stiller.satir}>
          <Pressable onPress={() => onGoster(bolge)} disabled={mesgul} style={stiller.secilebilir}>
            <MaterialCommunityIcons name="map-check" size={26} color={renk} />
            <View style={stiller.yaziAlani}>
              <Text style={stiller.baslik}>İnmiş harita ({boyutYazisi(bolge.boyut)})</Text>
              <Text style={stiller.yazi}>{saatYazisi(bolge.zaman)} · Görmek için dokun</Text>
            </View>
          </Pressable>
          <Pressable onPress={() => silmeyiSor(bolge)} disabled={mesgul} hitSlop={8} accessibilityLabel="Haritayı sil">
            <MaterialCommunityIcons name="trash-can-outline" size={24} color={renkler.tehlike} />
          </Pressable>
        </View>
      ))}

      <View style={stiller.kart}>
        <Text style={stiller.yazi}>{GIZLILIK_YAZISI}</Text>
        <AracDugmesi
          yazi={dugmeYazisi}
          ikon="download"
          renk={renk}
          aktifMi
          devreDisiMi={mesgul || listeDolu || !konumVar}
          dokununca={onIndir}
        />
      </View>
    </View>
  );
}

const stiller = StyleSheet.create({
  kart: {
    backgroundColor: renkler.kart,
    borderWidth: 1,
    borderColor: renkler.kartKenari,
    borderRadius: koseler.kart,
    padding: bosluklar.orta,
    marginTop: bosluklar.kucuk,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderWidth: 1,
    borderColor: renkler.kartKenari,
    borderRadius: koseler.kart,
    padding: bosluklar.orta,
    marginTop: bosluklar.kucuk,
  },
  secilebilir: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  yaziAlani: { flex: 1, marginLeft: bosluklar.orta },
  baslik: { color: renkler.yazi, fontSize: yaziBoyutlari.normal, fontWeight: 'bold' },
  yazi: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.kucuk, marginTop: 2 },
  cubuk: {
    height: 10,
    borderRadius: 5,
    backgroundColor: renkler.icKart,
    marginVertical: bosluklar.kucuk,
    overflow: 'hidden',
  },
  dolu: { height: 10 },
});
