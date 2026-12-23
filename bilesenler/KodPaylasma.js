// Bu dosya Koruma Modu'nun paylaşım kodunu gösterir ve seçilen acil kişilere SMS ile göndermeyi sağlar.
// Kişiler Profil'deki acil kişilerden gelir. Başta kimse seçili değildir: kodu kimin alacağına kullanıcı karar verir.

import { useState, useCallback } from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar } from '../araclar/tema';
import { acilKisileriOku } from '../araclar/depolama';
import { koduGoster, koduSmsIleGonder } from '../araclar/korumaModu';
import BolumKarti from './BolumKarti';
import AracDugmesi from './AracDugmesi';
import BilgiKutusu from './BilgiKutusu';

export default function KodPaylasma({ kod, renk }) {
  const [kisiler, setKisiler] = useState([]);
  const [secilenler, setSecilenler] = useState([]); // Seçilen telefon numaraları
  const [sonuc, setSonuc] = useState(null);

  // Profil'de telefonu yazılmış kişileri oku
  useFocusEffect(
    useCallback(() => {
      acilKisileriOku().then((liste) => setKisiler(liste.filter((kisi) => kisi.telefon)));
    }, [])
  );

  // Kişiye dokununca seç, tekrar dokununca seçimi kaldır
  function kisiyeDokunuldu(telefon) {
    if (secilenler.includes(telefon)) {
      setSecilenler(secilenler.filter((secilen) => secilen !== telefon));
    } else {
      setSecilenler([...secilenler, telefon]);
    }
  }

  async function smsGonder() {
    setSonuc(await koduSmsIleGonder(secilenler, kod));
  }

  return (
    <BolumKarti
      baslik="Paylaşım kodun"
      ikon="key-variant"
      renk={renk}
      aciklama="Bu kodu bilen, son konumunu görebilir. Yakının kodu kendi Hayat360’ındaki Yakınımı Gör ekranına yazar."
    >
      <Text style={stiller.kod} selectable>{koduGoster(kod)}</Text>

      {kisiler.length === 0 ? (
        <Text style={stiller.bilgi}>Kodu SMS ile göndermek için önce Profil’den telefonu olan bir acil kişi ekle.</Text>
      ) : (
        <Text style={stiller.bilgi}>Kod kime gönderilsin?</Text>
      )}
      {kisiler.map((kisi, sira) => {
        const seciliMi = secilenler.includes(kisi.telefon);
        return (
          <Pressable key={sira} onPress={() => kisiyeDokunuldu(kisi.telefon)} style={stiller.kisi}>
            <MaterialCommunityIcons name={seciliMi ? 'checkbox-marked' : 'checkbox-blank-outline'} size={28} color={renk} />
            <Text style={stiller.kisiYazisi}>{kisi.ad ? kisi.ad + ' (' + kisi.telefon + ')' : kisi.telefon}</Text>
          </Pressable>
        );
      })}
      {kisiler.length > 0 ? (
        <AracDugmesi yazi="Kodu SMS ile Gönder" ikon="message-text" renk={renk} devreDisiMi={secilenler.length === 0} dokununca={smsGonder} />
      ) : null}
      {sonuc ? <BilgiKutusu renk={sonuc.basarili ? renkler.guvenli : renkler.tehlike} yazi={sonuc.mesaj} /> : null}
    </BolumKarti>
  );
}

const stiller = StyleSheet.create({
  kod: {
    color: renkler.yazi,
    fontSize: yaziBoyutlari.baslik,
    fontWeight: 'bold',
    letterSpacing: 3,
    textAlign: 'center',
    marginTop: bosluklar.buyuk,
  },
  bilgi: { color: renkler.ikincilYazi, fontSize: yaziBoyutlari.normal, marginTop: bosluklar.buyuk },
  kisi: { flexDirection: 'row', alignItems: 'center', paddingVertical: bosluklar.orta },
  kisiYazisi: { flex: 1, color: renkler.yazi, fontSize: yaziBoyutlari.orta, marginLeft: bosluklar.orta },
});
