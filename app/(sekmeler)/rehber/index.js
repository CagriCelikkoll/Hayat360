// Bu dosya "Rehber" sekmesidir: afetlerden ÖNCE yapılacak hazırlıklar.
// En üstte not, altında açılıp kapanan kartlar (veri/rehber.js ve veri/rehber112.js).
// En altta "Öncesi" sekmesi olan senaryolar kategorilere göre listelenir; dokununca senaryo ekranı açılır.

import { useState } from 'react';
import { View, Text, SectionList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import rehberKonulari from '../../../veri/rehber';
import rehber112 from '../../../veri/rehber112';
import senaryolar from '../../../veri/senaryolar';
import kategoriler from '../../../veri/kategoriler';
import { renkler, yaziBoyutlari, bosluklar, koseler } from '../../../araclar/tema';

import EkranBasligi from '../../../bilesenler/EkranBasligi';
import RehberKarti from '../../../bilesenler/RehberKarti';
import SenaryoSatiri from '../../../bilesenler/SenaryoSatiri';

// Konunun kategorisinin rengini bulur (ör. 'dogal-afetler' -> '#E23A77')
function kategoriRengi(kategoriId) {
  const kategori = kategoriler.find((k) => k.id === kategoriId);
  return kategori ? kategori.renk : renkler.vurgu;
}

// Her kategori listede bir bölümdür; içinde "Öncesi" sekmesi dolu olan senaryolar durur.
// Metinler kopyalanmaz: satıra dokununca senaryonun kendi ekranı açılır.
const bolumler = [];
for (const kategori of kategoriler) {
  const hazirlikSenaryolari = senaryolar.filter((s) => s.kategori === kategori.id && s.oncesi !== null);
  if (hazirlikSenaryolari.length > 0) {
    bolumler.push({ kategori: kategori, data: hazirlikSenaryolari });
  }
}

export default function Rehber() {
  const router = useRouter();
  const [acikKonu, setAcikKonu] = useState(null); // Şu an açık olan kartın kimliği (aynı anda bir kart açık)

  // Karta dokununca: kapalıysa aç, açıksa kapat
  function kartaDokun(konuId) {
    if (acikKonu === konuId) {
      setAcikKonu(null);
    } else {
      setAcikKonu(konuId);
    }
  }

  // Listenin üstünde duran kısım: başlık, not ve açılır kartlar
  const ustKisim = (
    <View>
      <EkranBasligi baslik="Rehber" altYazi="Afetlerden önce yapılacaklar" />

      {/* Üstteki not: dokununca Acil Durum sekmesine gider */}
      <Pressable onPress={() => router.navigate('/acil')} style={stiller.not}>
        <MaterialCommunityIcons name="information-outline" size={24} color={renkler.vurgu} />
        <Text style={stiller.notYazisi}>Afet anında ne yapacağın için Acil Durum sekmesine bak.</Text>
        <MaterialCommunityIcons name="chevron-right" size={24} color={renkler.ikincilYazi} />
      </Pressable>

      <View style={stiller.liste}>
        {rehberKonulari.map((konu) => (
          <RehberKarti
            key={konu.id}
            konu={konu}
            renk={kategoriRengi(konu.kategori)}
            acikMi={acikKonu === konu.id}
            dokununca={() => kartaDokun(konu.id)}
          />
        ))}
        <RehberKarti
          konu={rehber112}
          renk={renkler.vurgu}
          acikMi={acikKonu === rehber112.id}
          dokununca={() => kartaDokun(rehber112.id)}
        />
      </View>

      <Text style={stiller.listeBasligi}>Bütün konularda önceden yapılacaklar</Text>
    </View>
  );

  return (
    <SafeAreaView style={stiller.ekran} edges={['top']}>
      {/* SectionList: uzun listede sadece ekrana yakın satırları çizer, kaydırma akıcı kalır */}
      <SectionList
        contentContainerStyle={stiller.icerik}
        ListHeaderComponent={ustKisim}
        sections={bolumler}
        keyExtractor={(senaryo) => senaryo.id}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <Text style={[stiller.kategoriAdi, { color: section.kategori.renk }]}>{section.kategori.ad}</Text>
        )}
        renderItem={({ item, section }) => (
          <SenaryoSatiri
            senaryo={item}
            renk={section.kategori.renk}
            dokununca={() => router.push(`/rehber/senaryo/${item.id}`)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const stiller = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renkler.arkaPlan },
  icerik: { paddingHorizontal: bosluklar.buyuk, paddingBottom: bosluklar.cokBuyuk },
  not: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderColor: renkler.vurgu,
    borderWidth: 1.5,
    borderRadius: koseler.kart,
    padding: bosluklar.orta,
    marginTop: bosluklar.buyuk,
  },
  notYazisi: {
    flex: 1,
    color: renkler.yazi,
    fontSize: yaziBoyutlari.normal,
    fontWeight: '600',
    marginHorizontal: bosluklar.kucuk,
  },
  liste: { marginTop: bosluklar.kucuk },
  listeBasligi: {
    color: renkler.yazi,
    fontSize: yaziBoyutlari.buyuk,
    fontWeight: 'bold',
    marginTop: bosluklar.cokBuyuk,
  },
  kategoriAdi: {
    fontSize: yaziBoyutlari.orta,
    fontWeight: 'bold',
    marginTop: bosluklar.buyuk,
    marginBottom: bosluklar.kucuk,
  },
});
