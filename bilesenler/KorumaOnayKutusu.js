// Bu dosya Koruma Modu açılmadan önceki onay kutusunu çizer: neyin, nereye, kime gönderildiği yazar.
// Metin veri/korumaOnayi.js dosyasından gelir. Kullanıcı "Kabul Ediyorum ve Aç"a basmadan
// konum alınmaz, izin istenmez ve hiçbir şey gönderilmez.

import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import korumaOnayi from '../veri/korumaOnayi';
import { renkler, yaziBoyutlari, bosluklar } from '../araclar/tema';
import BolumKarti from './BolumKarti';
import AracDugmesi from './AracDugmesi';

export default function KorumaOnayKutusu({ renk, bekleniyor, kabulEdince, vazgecince }) {
  return (
    <BolumKarti baslik="Açmadan önce oku" ikon="file-document-check" renk={renk} taslakMi={korumaOnayi.kontrolEdilecek}>
      {korumaOnayi.maddeler.map((madde) => (
        <View key={madde.baslik} style={stiller.madde}>
          <MaterialCommunityIcons name={madde.ikon} size={26} color={renk} />
          <View style={stiller.yazilar}>
            <Text style={stiller.baslik}>{madde.baslik}</Text>
            <Text style={stiller.aciklama}>{madde.aciklama}</Text>
          </View>
        </View>
      ))}
      <AracDugmesi yazi={bekleniyor ? 'Açılıyor…' : 'Kabul Ediyorum ve Aç'} ikon="check" renk={renk} aktifMi devreDisiMi={bekleniyor} dokununca={kabulEdince} />
      <AracDugmesi yazi="Vazgeç" ikon="close" renk={renkler.kartKenari} devreDisiMi={bekleniyor} dokununca={vazgecince} />
    </BolumKarti>
  );
}

const stiller = StyleSheet.create({
  madde: { flexDirection: 'row', marginTop: bosluklar.buyuk },
  yazilar: { flex: 1, marginLeft: bosluklar.orta },
  baslik: { color: renkler.yazi, fontSize: yaziBoyutlari.orta, fontWeight: 'bold' },
  aciklama: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.normal, marginTop: 2 },
});
