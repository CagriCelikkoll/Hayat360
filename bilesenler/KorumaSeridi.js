// Bu dosya Ana Sayfa'nın üstündeki "Koruma Modu AÇIK" şeridini çizer. Koruma Modu kapalıysa görünmez.
// Üzerindeki "Kapat" düğmesi tek dokunuşla gönderimi durdurur.
// Ana Sayfa her açıldığında, internet yokken telefonda bekleyen konumu da göndermeyi dener.

import { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar, koseler } from '../araclar/tema';
import { korumaBilgisiniOku, korumayiKapat } from '../araclar/korumaModu';
import { bekleyenKonumuGonder } from '../araclar/korumaGorevi';
import AracDugmesi from './AracDugmesi';
import BilgiKutusu from './BilgiKutusu';

export default function KorumaSeridi() {
  const [acik, setAcik] = useState(false);
  const [kapatiliyor, setKapatiliyor] = useState(false);
  const [sonuc, setSonuc] = useState(null); // Kapatınca gösterilen { basarili, mesaj }

  // Ana Sayfa'ya her gelişte Koruma Modu açık mı diye bak
  useFocusEffect(
    useCallback(() => {
      let ekranAcik = true;
      korumaBilgisiniOku().then((bilgi) => {
        if (ekranAcik) setAcik(bilgi.acik);
      });
      bekleyenKonumuGonder().catch(() => {}); // Kapalıysa ya da bekleyen yoksa hiçbir şey yapmaz
      return () => {
        ekranAcik = false;
        setSonuc(null);
      };
    }, [])
  );

  async function kapat() {
    setKapatiliyor(true);
    const kapatma = await korumayiKapat();
    setKapatiliyor(false);
    setSonuc(kapatma);
    setAcik(!kapatma.basarili); // Kapanmadıysa şerit kalsın ki tekrar denenebilsin
  }

  return (
    <>
      {acik ? (
        <View style={stiller.serit}>
          <View style={stiller.satir}>
            <MaterialCommunityIcons name="shield-account" size={30} color={renkler.guvenli} />
            <View style={stiller.yazilar}>
              <Text style={stiller.baslik}>Koruma Modu AÇIK</Text>
              <Text style={stiller.aciklama}>Son konumun, kodunu verdiğin kişilerle paylaşılıyor.</Text>
            </View>
          </View>
          <AracDugmesi yazi="Kapat" ikon="power" renk={renkler.tehlike} aktifMi devreDisiMi={kapatiliyor} dokununca={kapat} />
        </View>
      ) : null}
      {sonuc ? <BilgiKutusu renk={sonuc.basarili ? renkler.guvenli : renkler.tehlike} yazi={sonuc.mesaj} /> : null}
    </>
  );
}

const stiller = StyleSheet.create({
  serit: {
    backgroundColor: renkler.guvenliZemin,
    borderColor: renkler.guvenli,
    borderWidth: 1.5,
    borderRadius: koseler.kart,
    padding: bosluklar.buyuk,
    marginTop: bosluklar.buyuk,
  },
  satir: { flexDirection: 'row', alignItems: 'center' },
  yazilar: { flex: 1, marginLeft: bosluklar.orta },
  baslik: { color: renkler.yazi, fontSize: yaziBoyutlari.orta, fontWeight: 'bold' },
  aciklama: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.kucuk, marginTop: 2 },
});
