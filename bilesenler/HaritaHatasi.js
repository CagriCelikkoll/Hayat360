// Bu dosya harita çalışmadığında gösterilen ekrandır: Expo Go, web ya da beklenmeyen bir hata.
// Sadece harita ekranının yerine geçer; uygulamanın geri kalanı çalışmaya devam eder.

import { renkler } from '../araclar/tema';
import AracEkrani from './AracEkrani';
import AracDugmesi from './AracDugmesi';
import BilgiKutusu from './BilgiKutusu';

export default function HaritaHatasi({ mesaj, tekrarDene }) {
  return (
    <AracEkrani
      baslik="Çevrimdışı Harita"
      aciklama="İndirdiğin haritada internetsiz konumunu gör."
      ikon="map"
      renk={renkler.guvenli}
      internetliMi
    >
      <BilgiKutusu renk={renkler.tehlike} yazi={mesaj} />
      {tekrarDene ? <AracDugmesi yazi="Tekrar Dene" ikon="refresh" renk={renkler.guvenli} dokununca={tekrarDene} /> : null}
    </AracEkrani>
  );
}
