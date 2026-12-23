// Bu dosya "Yakınımı Gör" ekranıdır: yakının verdiği 10 karakterlik paylaşım kodu yazılır,
// sunucudan onun son konumu okunur. İnternet ister; internet yoksa çökmez, haber verir.
// Kendi konumunu göndermez ve yazılan kodu telefona kaydetmez.

import { useState, useRef } from 'react';

import { renkler } from '../../araclar/tema';
import { sunucuAyarliMi, koduTemizle, sonKonumuGetir } from '../../araclar/korumaSunucu';

import AracEkrani from '../../bilesenler/AracEkrani';
import AracDugmesi from '../../bilesenler/AracDugmesi';
import BilgiKutusu from '../../bilesenler/BilgiKutusu';
import MetinAlani from '../../bilesenler/MetinAlani';
import SonGorulmeKarti from '../../bilesenler/SonGorulmeKarti';

const YAKIN_RENGI = '#A46FE1'; // Mor
const KOD_UZUNLUGU = 10;

export default function YakinimiGorEkrani() {
  const [kod, setKod] = useState('');
  const [konum, setKonum] = useState(null);
  const [mesaj, setMesaj] = useState('');
  const [bekleniyor, setBekleniyor] = useState(false);
  const sonYazilanKod = useRef(''); // Cevap gelene kadar kod değişti mi diye bakmak için

  function kodDegisti(yeniKod) {
    sonYazilanKod.current = yeniKod;
    setKod(yeniKod);
    setKonum(null); // Eski kişinin konumu yeni kodun altında kalmasın
    setMesaj('');
  }

  async function goster() {
    if (koduTemizle(kod).length !== KOD_UZUNLUGU) {
      setMesaj('Paylaşım kodu 10 harf ve rakamdan oluşur. Kodu kontrol et.');
      return;
    }
    setMesaj('');
    setBekleniyor(true);
    const sonuc = await sonKonumuGetir(kod);
    setBekleniyor(false);
    if (sonYazilanKod.current !== kod) {
      return; // Beklerken başka kod yazılmış; bu cevap artık ona ait değil
    }
    if (!sonuc.basarili) {
      setMesaj(sonuc.mesaj); // Daha önce gelen konum ekranda kalabilir, üzerinde saati yazıyor
      return;
    }
    setKonum(sonuc.konum);
    if (!sonuc.konum) {
      setMesaj('Bu kodla gösterilecek konum yok. Kod yanlış olabilir, henüz konum gelmemiş ya da veri silinmiş olabilir.');
    }
  }

  return (
    <AracEkrani
      baslik="Yakınımı Gör"
      aciklama="Yakınının sana verdiği paylaşım kodunu yaz, son konumunu gör. İnternet ister."
      ikon="account-search"
      renk={YAKIN_RENGI}
      internetliMi
    >
      {!sunucuAyarliMi() ? (
        <BilgiKutusu renk={YAKIN_RENGI} yazi="Koruma Modu henüz ayarlanmadı." />
      ) : (
        <>
          <MetinAlani etiket="Paylaşım kodu" deger={kod} degisince={kodDegisti} ipucu="ABCDE 23456" enFazla={14} />
          <AracDugmesi
            yazi={bekleniyor ? 'Aranıyor…' : konum ? 'Yenile' : 'Son Konumu Göster'}
            ikon={konum ? 'refresh' : 'magnify'}
            renk={YAKIN_RENGI}
            aktifMi
            devreDisiMi={bekleniyor}
            dokununca={goster}
          />
          {mesaj ? <BilgiKutusu renk={renkler.tehlike} yazi={mesaj} /> : null}
          {konum ? <SonGorulmeKarti konum={konum} renk={YAKIN_RENGI} /> : null}
        </>
      )}
    </AracEkrani>
  );
}
