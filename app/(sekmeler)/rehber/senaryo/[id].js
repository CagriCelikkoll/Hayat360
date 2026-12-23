// Bu dosya Rehber'deki listeden açılan senaryo ekranıdır: /rehber/senaryo/deprem gibi.
// Acil Durum'daki senaryo ekranıyla aynı bileşeni (bilesenler/SenaryoEkrani.js) kullanır.
// Tek farkı: Rehber hazırlık içindir, bu yüzden ekran "Öncesi" sekmesiyle açılır.

import SenaryoEkrani from '../../../../bilesenler/SenaryoEkrani';

export default function RehberSenaryoEkrani() {
  return <SenaryoEkrani yedekAdres="/rehber" oncesiyleAc />;
}
