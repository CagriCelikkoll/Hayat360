// Bu dosya Hazırlık Listesi'nin altındaki "Aile Afet Planı" formudur:
// buluşma noktaları (mahalle dışı ve mahalle içi), şehir dışındaki irtibat kişisi ve bir not.
// Plan telefona kaydedilir; ekran açılınca kayıtlı plan geri yüklenir.
// Buluşma alanının yanındaki "Konumu kaydet", o anki GPS'i güvenli nokta olarak da saklar.

import { useState, useEffect } from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { renkler, yaziBoyutlari, bosluklar } from '../araclar/tema';
import { ailePlaniniOku, ailePlaniniKaydet, guvenliNoktaEkle } from '../araclar/depolama';
import { konumuAyrintiliAl } from '../araclar/konum';
import BolumKarti from './BolumKarti';
import MetinAlani from './MetinAlani';
import AracDugmesi from './AracDugmesi';

const PLAN_RENGI = '#4EA6FD'; // Mavi

// kaydedilince: kayıt bitince çağrılır (ekran "Kaydedildi" bildirimini gösterir)
export default function AilePlani({ kaydedilince }) {
  const [plan, setPlan] = useState({}); // { mahalleDisiBulusma, mahalleIciBulusma, irtibatAdi, irtibatTelefonu, not }
  const [konumAliniyor, setKonumAliniyor] = useState(false);
  const [konumMesaji, setKonumMesaji] = useState('');

  // Kayıtlı planı telefondan oku
  useEffect(() => {
    async function planiYukle() {
      setPlan(await ailePlaniniOku());
    }
    planiYukle();
  }, []);

  // Planın tek bir alanını değiştirir
  function alanDegistir(alan, yeniDeger) {
    setPlan({ ...plan, [alan]: yeniDeger });
  }

  async function kaydet() {
    await ailePlaniniKaydet(plan);
    kaydedilince();
  }

  // Yazı kutusunun yanındaki düğme: bulunduğun yeri "buluşma" türünde nokta olarak kaydeder.
  // İsim kutusunda yazı varsa onu kullanır (ör. "Okulun bahçesi"), yoksa varsayılan adı yazar.
  async function konumuNoktaYap(alan, varsayilanAd) {
    setKonumMesaji('');
    setKonumAliniyor(true);
    const konum = await konumuAyrintiliAl();
    if (!konum.basarili) {
      setKonumAliniyor(false);
      setKonumMesaji(konum.mesaj);
      return;
    }
    const yazilanAd = (plan[alan] || '').trim();
    const ad = yazilanAd !== '' ? yazilanAd : varsayilanAd;
    const sonuc = await guvenliNoktaEkle({ ad: ad, tur: 'bulusma', enlem: konum.enlem, boylam: konum.boylam });
    setKonumAliniyor(false);
    setKonumMesaji(sonuc.basarili ? '“' + ad + '” buluşma noktası olarak kaydedildi. Güvenli Noktaya Git’ten açabilirsin.' : sonuc.mesaj);
  }

  return (
    <BolumKarti
      baslik="Aile Afet Planı"
      ikon="account-group"
      renk={PLAN_RENGI}
      aciklama="Afette eve ulaşamazsanız nerede buluşacağınızı ve kimi arayacağınızı ailece önceden belirleyin."
    >
      <MetinAlani etiket="Buluşma noktası (mahalle dışı)" deger={plan.mahalleDisiBulusma}
        degisince={(yazi) => alanDegistir('mahalleDisiBulusma', yazi)} ipucu="Ör. Teyzemin evi, ... Sokak" />
      <KonumKaydetDugmesi bekliyor={konumAliniyor} dokununca={() => konumuNoktaYap('mahalleDisiBulusma', 'Mahalle dışı buluşma')} />
      <MetinAlani etiket="Buluşma noktası (mahalle içi)" deger={plan.mahalleIciBulusma}
        degisince={(yazi) => alanDegistir('mahalleIciBulusma', yazi)} ipucu="Ör. Okulun bahçesi" />
      <KonumKaydetDugmesi bekliyor={konumAliniyor} dokununca={() => konumuNoktaYap('mahalleIciBulusma', 'Mahalle içi buluşma')} />
      {konumMesaji !== '' ? <Text style={stiller.konumMesaji}>{konumMesaji}</Text> : null}
      <MetinAlani etiket="Şehir dışındaki irtibat kişisi – ad" deger={plan.irtibatAdi}
        degisince={(yazi) => alanDegistir('irtibatAdi', yazi)} ipucu="Ör. Ankara’daki dayım" />
      <MetinAlani etiket="Şehir dışındaki irtibat kişisi – telefon" deger={plan.irtibatTelefonu}
        degisince={(yazi) => alanDegistir('irtibatTelefonu', yazi)} ipucu="05xx xxx xx xx" klavye="phone-pad" enFazla={20} />
      <MetinAlani etiket="Not" deger={plan.not} degisince={(yazi) => alanDegistir('not', yazi)}
        ipucu="Ör. Kim kimi okuldan alacak?" cokSatirli />

      <AracDugmesi yazi="Planı Kaydet" ikon="content-save" renk={renkler.guvenli} aktifMi dokununca={kaydet} />
    </BolumKarti>
  );
}

// Buluşma alanı yazı kutusunun hemen altındaki küçük düğme
function KonumKaydetDugmesi({ bekliyor, dokununca }) {
  return (
    <Pressable onPress={dokununca} disabled={bekliyor} style={stiller.konumDugmesi}>
      <MaterialCommunityIcons name="crosshairs-gps" size={18} color={PLAN_RENGI} />
      <Text style={stiller.konumDugmeYazi}>{bekliyor ? 'Konum alınıyor…' : 'Konumu kaydet'}</Text>
    </Pressable>
  );
}

const stiller = StyleSheet.create({
  konumDugmesi: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: bosluklar.kucuk,
    paddingVertical: bosluklar.kucuk,
    paddingHorizontal: bosluklar.orta,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: PLAN_RENGI,
  },
  konumDugmeYazi: {
    color: PLAN_RENGI,
    fontSize: yaziBoyutlari.kucuk + 1,
    fontWeight: '600',
    marginLeft: bosluklar.kucuk,
  },
  konumMesaji: {
    color: renkler.ikincilYazi,
    fontSize: yaziBoyutlari.kucuk,
    marginTop: bosluklar.orta,
  },
});
