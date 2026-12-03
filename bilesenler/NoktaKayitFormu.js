// Bu dosya "bulunduğum yeri kaydet" formudur: noktanın adı ve türü seçilir.
// Konum (enlem, boylam) ekran tarafından GPS'ten alınmış olarak gelir; form tekrar GPS açmaz.

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar, koseler } from '../araclar/tema';
import { NOKTA_TURLERI } from '../araclar/depolama';
import MetinAlani from './MetinAlani';
import AracDugmesi from './AracDugmesi';

export default function NoktaKayitFormu({ renk, baslangicAd, baslangicTur, enlem, boylam, onKaydet, onVazgec }) {
  const [ad, setAd] = useState(baslangicAd || '');
  const [tur, setTur] = useState(baslangicTur || 'ev');
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [hata, setHata] = useState('');

  async function kaydet() {
    if (ad.trim() === '') {
      setHata('Bir ad yaz. Örnek: Ev, okul bahçesi, mahalle toplanma alanı.');
      return;
    }
    setHata('');
    setKaydediliyor(true);
    const mesaj = await onKaydet(ad.trim(), tur);
    // Kayıt tutarsa ekran yön görünümüne geçer; form kapanır. Hata varsa burada göster.
    if (mesaj) {
      setHata(mesaj);
      setKaydediliyor(false);
    }
  }

  const enlemYazi = Number(enlem).toFixed(5);
  const boylamYazi = Number(boylam).toFixed(5);

  return (
    <View>
      <Text style={stiller.aciklama}>
        Kaydedilecek konum: {enlemYazi}, {boylamYazi}
      </Text>

      <MetinAlani etiket="Noktanın adı" deger={ad} degisince={setAd} ipucu="Ör. Ev, okul bahçesi" enFazla={40} />

      <Text style={stiller.turBaslik}>Tür</Text>
      <View style={stiller.turler}>
        {NOKTA_TURLERI.map((secenek) => {
          const secili = secenek.id === tur;
          return (
            <Pressable
              key={secenek.id}
              onPress={() => setTur(secenek.id)}
              style={[stiller.tur, secili ? { backgroundColor: renk, borderColor: renk } : null]}
            >
              <MaterialCommunityIcons name={secenek.ikon} size={22} color={renkler.yazi} />
              <Text style={stiller.turYazi}>{secenek.ad}</Text>
            </Pressable>
          );
        })}
      </View>

      {hata !== '' ? <Text style={stiller.hata}>{hata}</Text> : null}

      <AracDugmesi
        yazi={kaydediliyor ? 'Kaydediliyor…' : 'Kaydet'}
        ikon="content-save"
        renk={renk}
        aktifMi={!kaydediliyor}
        devreDisiMi={kaydediliyor}
        dokununca={kaydet}
      />
      <AracDugmesi yazi="Vazgeç" ikon="close" renk={renkler.kartKenari} dokununca={onVazgec} />
    </View>
  );
}

const stiller = StyleSheet.create({
  aciklama: {
    color: renkler.ikincilYazi,
    fontSize: yaziBoyutlari.normal,
    marginTop: bosluklar.buyuk,
  },
  turBaslik: {
    color: renkler.ikincilYazi,
    fontSize: yaziBoyutlari.kucuk + 1,
    fontWeight: '600',
    marginTop: bosluklar.buyuk,
  },
  turler: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tur: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderColor: renkler.kartKenari,
    borderWidth: 1.5,
    borderRadius: koseler.kart,
    paddingVertical: bosluklar.orta,
    paddingHorizontal: bosluklar.orta,
    marginTop: bosluklar.kucuk,
  },
  turYazi: {
    color: renkler.yazi,
    fontSize: yaziBoyutlari.kucuk + 1,
    fontWeight: '600',
    marginLeft: bosluklar.kucuk,
    flexShrink: 1,
  },
  hata: {
    color: renkler.tehlike,
    fontSize: yaziBoyutlari.normal,
    marginTop: bosluklar.orta,
  },
});
