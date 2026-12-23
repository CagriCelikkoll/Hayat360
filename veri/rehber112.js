// Bu dosya Rehber'deki "112'ye ne söylemelisin?" kartının metnidir.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Uzman kontrol edene kadar "Taslak" etiketiyle görünür (KONTROL_LISTESI.md).

const rehber112 = {
  id: '112ye-ne-soylemelisin',
  baslik: '112’ye ne söylemelisin?',
  ikon: 'phone-in-talk-outline',
  kontrolEdilecek: true,
  maddeler: [
    {
      baslik: 'Önce konumunu söyle.',
      aciklama: 'İl ve ilçe, mahalle, sokak, bina numarası, blok ve katı belirt. Yoldaysan gidiş yönünü ve son geçtiğin tabelayı söyle.',
    },
    {
      baslik: 'Olayı tek cümleyle anlat.',
      aciklama: 'Ne olduğunu ve tehlikenin sürüp sürmediğini söyle. Su yükseliyor mu, duman var mı, çıkış kapalı mı? Gördüğünü anlat.',
    },
    {
      baslik: 'Etkilenen kişileri bildir.',
      aciklama: 'Kaç kişi olduğunu, kimin yaralandığını, kişinin tepki verip vermediğini ve normal nefes alıp almadığını söyle.',
    },
    {
      baslik: 'Görevliyi dinle.',
      aciklama: 'Soruları yanıtla. Görevli kapatmanı söyleyene kadar hatta kal. Durum değişirse tekrar bilgi ver.',
    },
    {
      baslik: 'Konuşamıyorsan SMS gönder.',
      aciklama: 'Aramak daha hızlıdır. Konuşamıyorsan 112’ye ilk mesajda konumu, olayı ve kişi sayısını yaz. SMS için SIM kart ve şebeke gerekir.',
    },
    {
      baslik: 'Doğal gaz kaçağında dışarıdan ara.',
      aciklama: 'Gaz kokan yerde telefon veya elektrik düğmesi kullanma. Güvenli yerden 187’yi, can tehlikesi veya yangında önce 112’yi ara.',
    },
  ],
};

export default rehber112;
