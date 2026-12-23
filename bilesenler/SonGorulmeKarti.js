// Bu dosya "Yakınımı Gör" ekranında yakının son bilgilerini gösterir: son görülme, konum zamanı,
// doğruluk ve pil. Alttaki not her zaman durur: yeni bilgi gelmemesi "tehlikede" demek değildir.

import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { renkler, yaziBoyutlari, bosluklar } from '../araclar/tema';
import { haritadaAc } from '../araclar/konum';
import { saatYazisi, neKadarOnce } from '../araclar/zaman';
import BolumKarti from './BolumKarti';
import AracDugmesi from './AracDugmesi';
import BilgiKutusu from './BilgiKutusu';

// Tek bir "etiket: değer" satırı
function Satir({ etiket, deger }) {
  return (
    <View style={stiller.satir}>
      <Text style={stiller.etiket}>{etiket}</Text>
      <Text style={stiller.deger}>{deger}</Text>
    </View>
  );
}

export default function SonGorulmeKarti({ konum, renk }) {
  const [haritaHatasi, setHaritaHatasi] = useState('');

  // Bilinmeyen değerleri uydurmuyoruz, "bilinmiyor" yazıyoruz
  const dogruluk = konum.dogruluk === null ? 'bilinmiyor' : 'yaklaşık ±' + Math.round(konum.dogruluk) + ' m';
  const pil = konum.pil === null ? 'bilinmiyor' : '%' + konum.pil;

  async function haritayiAc() {
    const sonuc = await haritadaAc(konum.enlem, konum.boylam);
    setHaritaHatasi(sonuc.basarili ? '' : sonuc.mesaj);
  }

  return (
    <BolumKarti baslik={'Son görülme: ' + saatYazisi(konum.sunucuZamani)} ikon="clock-outline" renk={renk} aciklama={neKadarOnce(konum.sunucuZamani)}>
      <Satir etiket="Konumun alındığı zaman" deger={saatYazisi(konum.konumZamani) + ' (' + neKadarOnce(konum.konumZamani) + ')'} />
      <Satir etiket="Doğruluk" deger={dogruluk} />
      <Satir etiket="O andaki pil" deger={pil} />
      <Satir etiket="Konum" deger={konum.enlem.toFixed(5) + ', ' + konum.boylam.toFixed(5)} />
      <AracDugmesi yazi="Haritada Aç" ikon="map" renk={renk} aktifMi dokununca={haritayiAc} />
      {haritaHatasi ? <BilgiKutusu renk={renkler.tehlike} yazi={haritaHatasi} /> : null}
      <Text style={stiller.not}>
        Yeni bilgi gelmemesi tehlikede olduğu anlamına gelmez. Pil bitmiş, internet kesilmiş ya da Koruma Modu kapatılmış olabilir.
      </Text>
    </BolumKarti>
  );
}

const stiller = StyleSheet.create({
  satir: { marginTop: bosluklar.orta },
  etiket: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.kucuk },
  deger: { color: renkler.yazi, fontSize: yaziBoyutlari.orta, fontWeight: '600' },
  not: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.normal, marginTop: bosluklar.buyuk },
});
