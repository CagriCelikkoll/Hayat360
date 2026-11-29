// Bu dosya senaryo çizimlerini senaryo kimliğiyle eşleştirir.
// Yeni bir görsel eklemek: önce "node betikler/gorselleri-kucult.js" çalışsın,
// sonra aşağıdaki listeye tek satır require ekle.
// Listede olmayan senaryonun Durum Anı sekmesinde görsel çıkmaz.
// Düz kenarları kırpılacak görseller betikteki kirpilacaklar listesindedir.

const gorseller = {
  deprem: require('../assets/gorseller/senaryolar/deprem.jpg'),
  sel: require('../assets/gorseller/senaryolar/sel.jpg'),
  'bina-yangini': require('../assets/gorseller/senaryolar/bina-yangini.jpg'),
  'enkaz-altinda-kalma': require('../assets/gorseller/senaryolar/enkaz-altinda-kalma.jpg'),
  'siddetli-kanama': require('../assets/gorseller/senaryolar/siddetli-kanama.jpg'),
};

export default gorseller;
