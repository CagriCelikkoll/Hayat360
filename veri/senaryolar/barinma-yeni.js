// Bu dosya "barinma" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = [
  {
    id: 'icme-suyu-kirliligi',
    kategori: 'barinma',
    ad: 'İçme suyu kirliliği',
    ikon: 'water-remove-outline',
    oncesi: {
      baslik: 'İçme Suyu Kirlenmeden Önce',
      ozet: 'Kirlenme her zaman renkten, kokudan veya tattan anlaşılmaz. Güvenli bir yedek su kaynağı ve duyuru kanalı belirle.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Su idaresinin kanalını kaydet.',
          aciklama: 'Kesinti, arıza ve su kalitesi uyarılarını nereden alacağını öğren. Mahalleni ve binanın su aldığı hattı bil.',
        },
        {
          ikon: 'package-variant-closed',
          baslik: 'Acil su yedeği oluştur.',
          aciklama: 'İçme, yemek ve diş temizliği için en az üç günlük güvenli su planla. Tarihini kontrol edip serin yerde sakla.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Suyun geçtiği yerleri belirle.',
          aciklama: 'Binada depo, arıtıcı, su sebili veya otomatik buz makinesi varsa yerini öğren. Kirlenme yalnızca musluğu etkilemeyebilir.',
        },
        {
          ikon: 'baby-face-outline',
          baslik: 'Özel ihtiyaçları planla.',
          aciklama: 'Bebek beslenmesi, düzenli ilaçlar ve evcil hayvanlar için güvenli su ayır. Bakım verenlerle su uyarısında ne yapacağınızı konuş.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Uyarı türlerini ayırt et.',
          aciklama: 'Kaynatma, içmeme ve hiç kullanmama uyarıları farklıdır. Her birinde hangi kullanımın güvenli olduğunu duyurudan doğrula.',
        },
      ],
      guvenliIpuclari: ['Duyuruları aç.', 'Yedek su ayır.', 'Depoyu öğren.'],
      kacinilmasiGerekenler: ['Tadına bakma.', 'Filtreye bel bağlama.', 'Suyu açık bırakma.'],
      ozelDurum: {
        ikon: 'filter-outline',
        baslik: 'Ev tipi filtren varsa',
        aciklama: 'Her filtre her mikrobu veya kimyasalı gidermez. Cihazın bulunması yerel su uyarısından muaf olduğun anlamına gelmez.',
      },
      kaynak: 'CDC • ABD Çevre Koruma Ajansı • Sağlık Bakanlığı',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Su Kirliliği Uyarısı Geldi',
      ozet: 'Önce uyarının kapsadığı adresi ve yasaklanan kullanımları oku. Talimat netleşene kadar güvenli ambalajlı su seç.',
      yapilacaklar: [
        {
          ikon: 'fire',
          baslik: 'Kaynatma uyarısıysa süreye uy.',
          aciklama: 'Mikrop riski için yerel talimatı uygula. CDC’nin genel önerisi fokurdayan suda 1 dakika, yaklaşık 2.000 m üzerinde 3 dakikadır.',
        },
        {
          ikon: 'cup-water',
          baslik: 'İçmeyin deniyorsa kaynatmaya güvenme.',
          aciklama: 'Kimyasal kirlilik kaynatmayla giderilemeyebilir. İçme, yemek, diş fırçalama ve buz için güvenli ambalajlı su kullan.',
        },
        {
          ikon: 'cancel',
          baslik: 'Hiç kullanmayın deniyorsa teması kes.',
          aciklama: 'Musluk suyunu banyo, el yıkama veya temizlik için de kullanma. Yetkililer izin verene kadar alternatif güvenli su kullan.',
        },
        {
          ikon: 'snowflake',
          baslik: 'Şebekeye bağlı buzu kullanma.',
          aciklama: 'Otomatik buz yapımını durdur. Riskli dönemde yapılmış buzu at. Şebekeye bağlı sebil ve buzdolabından su içme.',
        },
        {
          ikon: 'baby-face-outline',
          baslik: 'Başkalarının kullanımını da düşün.',
          aciklama: 'Evdeki herkesi uyar. Bebekler ve evcil hayvanlar için de güvenli su kullan. Yemek hazırlayan kişilere duyuruyu ilet.',
        },
      ],
      guvenliIpuclari: ['Uyarıyı tam oku.', 'Güvenli su seç.', 'Buzu kontrol et.'],
      kacinilmasiGerekenler: ['Suyu tatma.', 'Yasağı karıştırma.', 'Filtreye güvenme.'],
      ozelDurum: {
        ikon: 'phone-in-talk-outline',
        baslik: 'Şüpheli sudan içtiysen',
        aciklama: 'Duyurudaki sağlık önerisini izle. Kimyasal zehirlenme şüphesinde 114’ü ara. Nefes darlığı, nöbet veya bilinç bozukluğunda hemen 112’yi ara.',
      },
      kaynak: 'CDC • ABD Çevre Koruma Ajansı • Sağlık Bakanlığı',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Su Uyarısı Kalktıktan Sonra',
      ozet: 'Yasağın senin adresin için kalktığını doğrula. Hatlarda ve cihazlarda eski su kalmış olabilir.',
      yapilacaklar: [
        {
          ikon: 'map-marker-outline',
          baslik: 'Adres ve saati kontrol et.',
          aciklama: 'Komşu mahalledeki duyuru farklı olabilir. Su sağlayıcının açıklamasında kendi sokağını ve dönüş saatini doğrula.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Hatları tarif edildiği gibi akıt.',
          aciklama: 'Su sağlayıcısının belirttiği musluk sırasını ve süreyi uygula. Her olayda aynı süre yeterli olmayabilir.',
        },
        {
          ikon: 'filter-outline',
          baslik: 'Filtre ve bağlı cihazları kontrol et.',
          aciklama: 'Arıtıcı, sebil ve buzdolabı için bildirilen temizlik veya filtre değişimini uygula. Gerekirse yetkili servis çağır.',
        },
        {
          ikon: 'snowflake',
          baslik: 'Eski buzu yenile.',
          aciklama: 'Etkilenen suyla yapılmış buzu at. Buz kutusunu ve makineyi üretici ile su idaresinin talimatlarına göre temizle.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Bina deposunu unutma.',
          aciklama: 'Depoda eski su kalmış olabileceğini yönetime bildir. Gerekli kontroller tamamlanana kadar alternatif kaynağını kullan.',
        },
      ],
      guvenliIpuclari: ['Adresi doğrula.', 'Hatları kontrol et.', 'Buzu değiştir.'],
      kacinilmasiGerekenler: ['Suyu tatma.', 'Depoyu atlama.', 'Eski buzu kullanma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Suda hâlâ olağan dışı koku varsa',
        aciklama: 'İçmeyi bırak ve su idaresine adresinle birlikte bildir. Tat testi yapma. Kullanımdan sonra hastalık geliştiyse sağlık kuruluşuna başvur.',
      },
      kaynak: 'CDC • ABD Çevre Koruma Ajansı • Sağlık Bakanlığı',
      kontrolEdilecek: true,
    },
  },
];

// barinma.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = {};

export default yeniSenaryolar;
