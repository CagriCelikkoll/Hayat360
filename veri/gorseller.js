// Bu dosya senaryo çizimlerini senaryo kimliğiyle eşleştirir.
// Yeni bir görsel eklemek: önce "node betikler/gorselleri-kucult.js" çalışsın,
// sonra aşağıdaki listeye tek satır require ekle.
// Listede olmayan senaryonun Durum Anı sekmesinde görsel çıkmaz.
// Düz kenarları kırpılacak görseller betikteki kirpilacaklar listesindedir.

const gorseller = {
  deprem: require('../assets/gorseller/senaryolar/deprem.jpg'),
  sel: require('../assets/gorseller/senaryolar/sel.jpg'),
  tsunami: require('../assets/gorseller/senaryolar/tsunami.jpg'),
  firtina: require('../assets/gorseller/senaryolar/firtina.jpg'),
  'yildirim-tehlikesi': require('../assets/gorseller/senaryolar/yildirim-tehlikesi.jpg'),
  hortum: require('../assets/gorseller/senaryolar/hortum.jpg'),
  heyelan: require('../assets/gorseller/senaryolar/heyelan.jpg'),

  'dogal-gaz-kacagi': require('../assets/gorseller/senaryolar/dogal-gaz-kacagi.jpg'),
  'kimyasal-sizinti': require('../assets/gorseller/senaryolar/kimyasal-sizinti.jpg'),
  'bina-yangini': require('../assets/gorseller/senaryolar/bina-yangini.jpg'),
  'trafik-kazasi': require('../assets/gorseller/senaryolar/trafik-kazasi.jpg'),

  'tipide-mahsur-kalma': require('../assets/gorseller/senaryolar/tipide-mahsur-kalma.jpg'),
  'asansorde-mahsur-kalma': require('../assets/gorseller/senaryolar/asansorde-mahsur-kalma.jpg'),
  'enkaz-altinda-kalma': require('../assets/gorseller/senaryolar/enkaz-altinda-kalma.jpg'),
  'rip-akintisi': require('../assets/gorseller/senaryolar/rip-akintisi.jpg'),
  'suda-bogulma': require('../assets/gorseller/senaryolar/suda-bogulma.jpg'),

  'inme-suphesi': require('../assets/gorseller/senaryolar/inme-suphesi.jpg'),
  'siddetli-kanama': require('../assets/gorseller/senaryolar/siddetli-kanama.jpg'),
  'burun-kanamasi': require('../assets/gorseller/senaryolar/burun-kanamasi.jpg'),
  nobet: require('../assets/gorseller/senaryolar/nobet.jpg'),

  'dogada-kaybolma': require('../assets/gorseller/senaryolar/dogada-kaybolma.jpg'),
  'yilan-isirigi': require('../assets/gorseller/senaryolar/yilan-isirigi.jpg'),
  'kene-tutunmasi': require('../assets/gorseller/senaryolar/kene-tutunmasi.jpg'),
  'orman-yangini': require('../assets/gorseller/senaryolar/orman-yangini.jpg'),

  'kopmus-elektrik-hatti': require('../assets/gorseller/senaryolar/kopmus-elektrik-hatti.jpg'),
  'elektrik-kesintisi': require('../assets/gorseller/senaryolar/elektrik-kesintisi.jpg'),
  'iletisim-kesintisi': require('../assets/gorseller/senaryolar/iletisim-kesintisi.jpg'),
  'sisen-telefon-pili': require('../assets/gorseller/senaryolar/sisen-telefon-pili.jpg'),
  'karbonmonoksit-suphesi': require('../assets/gorseller/senaryolar/karbonmonoksit-suphesi.jpg'),

  'sogukta-barinma': require('../assets/gorseller/senaryolar/sogukta-barinma.jpg'),
  'kesintide-gida-guvenligi': require('../assets/gorseller/senaryolar/kesintide-gida-guvenligi.jpg'),
  'temiz-su-ihtiyaci': require('../assets/gorseller/senaryolar/temiz-su-ihtiyaci.jpg'),
  'guvenli-barinak-arama': require('../assets/gorseller/senaryolar/guvenli-barinak-arama.jpg'),
};

export default gorseller;
