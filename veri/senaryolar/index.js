// Bu dosya 7 kategorinin senaryo dosyalarını tek bir listede birleştirir.
// Uygulamanın geri kalanı senaryolara hep buradan ulaşır: import senaryolar from '.../veri/senaryolar'
// Her kategorinin iki dosyası var: dogal-afetler.js (ilk senaryolar) ve dogal-afetler-yeni.js
// (sonradan eklenen senaryolar + eski senaryolara eklenen "Öncesi" sekmeleri).

// --- Bir senaryonun alanları ---
// id:        Adreste görünen kimlik (ör. 'deprem' -> /acil/deprem)
// kategori:  veri/kategoriler.js'deki kategori kimliği (ör. 'dogal-afetler')
// ad:        Listede görünen genel ad (ör. 'Deprem')
// ikon:      Başlıktaki büyük ikon (MaterialCommunityIcons setinden)
// oncesi:    Olaydan önce yapılacak hazırlıklar; içeriği yoksa null (buton soluk görünür)
// durumAni:  Olay sırasındaki sekme; içeriği yoksa null
// sonrasi:   Olaydan sonraki sekme; içeriği yoksa null
//
// --- Bir sekmenin (oncesi / durumAni / sonrasi) alanları ---
// baslik:                 Sekme seçiliyken ekranda görünen başlık (ör. 'Deprem Anında', 'Deprem Sonrası')
// ozet:                   Başlığın altındaki 1-2 satırlık açıklama
// yapilacaklar:           Her madde { ikon, baslik, aciklama }. Genelde 5 madde; sayı değişebilir (Çığ'da 7-8)
// guvenliIpuclari:        Yeşil kutudaki 3 madde
// kacinilmasiGerekenler:  Kırmızı kutudaki 3 madde
// ozelDurum:              Alttaki özel durum kartı { ikon, baslik, aciklama }
// kaynak:                 En alttaki "Kaynak:" satırı
// kontrolEdilecek:        true ise bu metni fotoğraftan değil biz yazdık; uzman kontrol etmeli.
//                         Ekranda başlığın yanında sarı "Taslak" etiketi çıkar; KONTROL_LISTESI.md'de listelenir.
// gorsel:                 Yalnızca durumAni'de, varsa. Çizim dosyası (require).
//                         Eşleşme veri/gorseller.js'de tutulur. Görseli olmayan senaryoda bu alan yoktur.

import dogalAfetSenaryolari from './dogal-afetler';
import insanKaynakliSenaryolar from './insan-kaynakli';
import kurtarmaSenaryolari from './kurtarma';
import saglikSenaryolari from './saglik';
import dogaSartlariSenaryolari from './doga-sartlari';
import teknolojikSenaryolar from './teknolojik';
import barinmaSenaryolari from './barinma';
import yeniDogalAfetler, { oncesiSekmeleri as dogalAfetOncesi } from './dogal-afetler-yeni';
import yeniInsanKaynakli, { oncesiSekmeleri as insanKaynakliOncesi } from './insan-kaynakli-yeni';
import yeniKurtarma, { oncesiSekmeleri as kurtarmaOncesi } from './kurtarma-yeni';
import yeniSaglik, { oncesiSekmeleri as saglikOncesi } from './saglik-yeni';
import yeniDogaSartlari, { oncesiSekmeleri as dogaSartlariOncesi } from './doga-sartlari-yeni';
import yeniTeknolojik, { oncesiSekmeleri as teknolojikOncesi } from './teknolojik-yeni';
import yeniBarinma, { oncesiSekmeleri as barinmaOncesi } from './barinma-yeni';
import gorseller from '../gorseller';

// Bütün kategorilerin senaryolarını uç uca ekleyip tek liste yapıyoruz.
// Sıra, kategorilerin veri/kategoriler.js'deki sırasıyla aynı; her kategoride önce eski, sonra yeni senaryolar.
const senaryolar = [
  ...dogalAfetSenaryolari,
  ...yeniDogalAfetler,
  ...insanKaynakliSenaryolar,
  ...yeniInsanKaynakli,
  ...kurtarmaSenaryolari,
  ...yeniKurtarma,
  ...saglikSenaryolari,
  ...yeniSaglik,
  ...dogaSartlariSenaryolari,
  ...yeniDogaSartlari,
  ...teknolojikSenaryolar,
  ...yeniTeknolojik,
  ...barinmaSenaryolari,
  ...yeniBarinma,
];

// Eski senaryoların "Öncesi" sekmeleri: senaryo kimliği -> sekme
const oncesiSekmeleri = {
  ...dogalAfetOncesi,
  ...insanKaynakliOncesi,
  ...kurtarmaOncesi,
  ...saglikOncesi,
  ...dogaSartlariOncesi,
  ...teknolojikOncesi,
  ...barinmaOncesi,
};

// Eski senaryolara "Öncesi" sekmesini ekle; içeriği olmayanlarda null kalsın
for (const senaryo of senaryolar) {
  if (!senaryo.oncesi) {
    senaryo.oncesi = oncesiSekmeleri[senaryo.id] || null;
  }
}

// Görseli olan senaryolarda çizimi Durum Anı sekmesine ekle.
// Hangi kimliğin hangi dosyayı kullandığı tek yerde durur: veri/gorseller.js.
// Görseli olmayan senaryoya "gorsel" alanı hiç yazılmaz.
for (const senaryo of senaryolar) {
  const gorsel = gorseller[senaryo.id];
  if (gorsel && senaryo.durumAni) {
    senaryo.durumAni.gorsel = gorsel;
  }
}

// Kimliği (id) verilen senaryoyu bulur; bulamazsa undefined döner
export function senaryoBul(id) {
  return senaryolar.find((senaryo) => senaryo.id === id);
}

export default senaryolar;
