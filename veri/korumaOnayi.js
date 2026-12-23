// Bu dosya Koruma Modu açılmadan önce gösterilen onay metnidir: ne, nereye, kime, ne sıklıkla gönderilir.
// Aynı metin öğretmenin okuması için KONTROL_LISTESI.md'de de var; birini değiştirirsen diğerini de değiştir.

const korumaOnayi = {
  kontrolEdilecek: true, // Öğretmen/uzman okuyana kadar ekranda "Taslak" etiketi görünür
  maddeler: [
    {
      ikon: 'map-marker-radius',
      baslik: 'Ne gönderilir?',
      aciklama:
        'Telefonunun yaklaşık konumu ve hata payı, konumun alındığı zaman ve pil yüzden. Adın, telefon numaran ve kişilerin gönderilmez.',
    },
    {
      ikon: 'cloud-upload',
      baslik: 'Nereye gönderilir?',
      aciklama:
        'İnternetteki sunucumuza (Supabase). Sunucu, her internet bağlantısında olduğu gibi telefonunun internet adresini (IP) de görebilir.',
    },
    {
      ikon: 'account-eye',
      baslik: 'Kim görebilir?',
      aciklama:
        'Paylaşım kodunu bilen herkes son konumunu görebilir. Kodu sadece güvendiğin kişilere ver. Sunucuyu yöneten proje sahibi de kayıtlara teknik olarak ulaşabilir.',
    },
    {
      ikon: 'timer-outline',
      baslik: 'Ne sıklıkla?',
      aciklama:
        'Sen kapatana kadar, ekran kapalıyken de, yaklaşık 1–5 dakikada bir. Telefon uykudayken veya internet yokken daha seyrek olabilir.',
    },
    {
      ikon: 'database-clock',
      baslik: 'Ne kadar saklanır?',
      aciklama:
        'Sunucuda sadece son konumun durur, gezdiğin yerlerin listesi tutulmaz. 7 gün yeni konum gelmezse o da silinir.',
    },
    {
      ikon: 'power',
      baslik: 'Nasıl kapatılır, nasıl silinir?',
      aciklama:
        'Açıkken telefonunda kalıcı bir bildirim görünür. Kapatınca gönderim hemen durur ama son konumun sunucuda kalır. Onu da kaldırmak için "Sunucudaki Verimi Sil"e bas. Uygulamayı silmek sunucudaki veriyi silmez.',
    },
    {
      ikon: 'alert-circle-outline',
      baslik: 'Bunu unutma',
      aciklama:
        'Koruma Modu 112’yi aramaz ve kimseye alarm göndermez. Acil durumda 112’yi ara. 18 yaşından küçüksen açmadan önce ailene danış.',
    },
  ],
};

export default korumaOnayi;
