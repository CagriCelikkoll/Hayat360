// Bu dosya "kurtarma" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = [
  {
    id: 'aracin-suya-dusmesi',
    kategori: 'kurtarma',
    ad: 'Aracın suya düşmesi',
    ikon: 'car-emergency',
    oncesi: {
      baslik: 'Araçla Su Kenarında Yolculuk',
      ozet: 'Derin suya düşen araçtan çıkmak için az zaman vardır. Kemer tokasını ve yan cam kumandalarını önceden tanı.',
      yapilacaklar: [
        {
          ikon: 'map-marker-path',
          baslik: 'Su basan yola girme.',
          aciklama: 'Derinliğini veya yolun durumunu bilmiyorsan geri dön. Harita uygulaması yolu açık gösterse bile taşkın bariyerini aşma.',
        },
        {
          ikon: 'car',
          baslik: 'Cam kontrollerini bul.',
          aciklama: 'Tüm yan camların sürücüden nasıl açıldığını ve arka cam kilidini öğren. Yolcular da kendi pencere düğmesini tanısın.',
        },
        {
          ikon: 'magnify',
          baslik: 'Yan camın türünü öğren.',
          aciklama: 'Cam köşesinde veya araç kılavuzunda temperli ya da lamine bilgisini ara. Lamine cam standart acil cam kırıcıyla açılmayabilir.',
        },
        {
          ikon: 'baby-face-outline',
          baslik: 'Çocuk koltuğunun tokasını tanı.',
          aciklama: 'Her yolculukta çocuğu uygun şekilde bağla. Durmuş araçta yetişkinler tokaları hızla nasıl açacaklarını öğrensin.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çıkış sırasını paylaş.',
          aciklama: 'Araç derin suya düşüp batmaya başlarsa kemeri çözmek, yan camı açmak ve çocukları önce çıkarmak gerektiğini konuş.',
        },
      ],
      guvenliIpuclari: ['Camları tanı.', 'Tokayı öğren.', 'Planı paylaş.'],
      kacinilmasiGerekenler: ['Su kaplı yola girme.', 'Bariyeri aşma.', 'Cam türünü varsayma.'],
      ozelDurum: {
        ikon: 'shield-outline',
        baslik: 'İki farklı su tehlikesi',
        aciklama: 'Bu çıkış planı derin suya düşüp batan araç içindir. Araç hızlı sel akıntısında mahsur kaldıysa suya atlama. O durumda 112’den yönlendirme al.',
      },
      kaynak: 'Rhode Island DMV • Lifesaving Resources • AAA',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Araç Suya Düştü, Batıyor',
      ozet: 'Kemerini çöz, yan camı hemen aç ve çocukları önce çıkar. Araç batarken telefon görüşmesiyle zaman kaybetme.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Kemerini hemen çöz.',
          aciklama: 'Araç suya düştüğünde hareket edebilmek için tokanı aç. Diğer yetişkinlere de kemerlerini çözmelerini söyle.',
        },
        {
          ikon: 'car',
          baslik: 'Yan camı sonuna kadar aç.',
          aciklama: 'Elektrik sistemi çalışırken düğmeye hemen bas. Kapıyı zorlamak veya kabinin suyla dolmasını beklemek zaman kaybettirir.',
        },
        {
          ikon: 'hammer',
          baslik: 'Cam açılmıyorsa diğerini dene.',
          aciklama: 'Açılabilen yan camı kullan. Uygun kaçış aleti yalnızca temperli camı kırabilir. Lamine ön camı kırmaya uğraşma.',
        },
        {
          ikon: 'baby-face-outline',
          baslik: 'Çıkış açılınca çocuklara yardım et.',
          aciklama: 'Çocukların kemerlerini ve koltuk bağlarını çöz. Önce çocukları açık camdan dışarı yönlendir. Küçük çocuğu destekle.',
        },
        {
          ikon: 'waves',
          baslik: 'Camdan çık ve yüzeye ulaş.',
          aciklama: 'Eşyaları bırak. Çıktığında nefesini düzenle, mümkünse yüzen bir desteğe tutun. Güvenli olur olmaz 112’ye haber ver.',
        },
      ],
      guvenliIpuclari: ['Kemeri çöz.', 'Yan camı aç.', 'Önce çocukları çıkar.'],
      kacinilmasiGerekenler: ['Telefonla oyalanma.', 'Su dolmasını bekleme.', 'Çantaya uzanma.'],
      ozelDurum: {
        ikon: 'phone-in-talk-outline',
        baslik: 'Kıyıdan olayı görüyorsan',
        aciklama: 'Hemen 112’yi ara. Aracın suya girdiği yeri gözden kaçırma. Çıkan kişi sayısını ve aracın yönünü bildir. Eğitimsizsen suya dalma.',
      },
      kaynak: 'Rhode Island DMV • Lifesaving Resources • AAA',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Batan Araçtan Çıktıktan Sonra',
      ozet: 'Yüzünü suyun üzerinde tutup nefesini toparla. Güvenli noktaya ulaşınca içeride kalan veya kayıp kişileri hemen bildir.',
      yapilacaklar: [
        {
          ikon: 'lifebuoy',
          baslik: 'Yüzeyde kal.',
          aciklama: 'Solunumunu kontrol et. Hemen uzun mesafe yüzmeye çalışma. Varsa can simidine veya yüzen sağlam bir desteğe tutun.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: '112’ye net yer tarifi ver.',
          aciklama: 'Aracın suya düştüğü noktayı, en yakın yol veya köprüyü, araç rengini ve kaç kişinin çıktığını bildir.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Eksik kişiyi tarif et.',
          aciklama: 'Kimin hangi koltukta olduğunu ve en son nerede görüldüğünü söyle. Kayıp veya eşya için batan araca tekrar dalma.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Kıyıda solunumu kontrol et.',
          aciklama: 'Kişi tepkisiz ve normal solumuyorsa 112 yönlendirmesiyle canlandırmaya başla. Suda nefessiz kalan herkes için sağlık desteği iste.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Rüzgârdan ve soğuktan koru.',
          aciklama: 'Korunaklı yerde ıslak giysiyi kuru katlarla değiştir. Başa veya boyna darbe aldıysan ekibe bildir.',
        },
      ],
      guvenliIpuclari: ['Yardım iste.', 'Eksikleri bildir.', 'Sıcak tut.'],
      kacinilmasiGerekenler: ['Araca dalma.', 'Yalnız bırakma.', 'Belirtiyi göz ardı etme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Nefes alıyor ama öksürüyorsa',
        aciklama: 'Geçmeyen öksürük, hızlı soluma veya olağan dışı uyku hâlini 112’ye bildir. Su çıkarmak için kişiyi ters çevirme veya karnına basma.',
      },
      kaynak: 'Rhode Island DMV • Lifesaving Resources • AAA',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'havuzda-bogulma-tehlikesi',
    kategori: 'kurtarma',
    ad: 'Havuzda boğulma tehlikesi',
    ikon: 'pool',
    oncesi: {
      baslik: 'Havuza Girmeden Önce',
      ozet: 'Boğulma sessiz ve hızlı olabilir. Çocuğu kimin izleyeceğini açıkça belirle. Cankurtaran olsa da yakın gözetimi sürdür.',
      yapilacaklar: [
        {
          ikon: 'eye-outline',
          baslik: 'Bir yetişkin gözetimi üstlensin.',
          aciklama: 'Görev devredilene kadar yalnızca suyu izle. Telefon, kitap ve sohbetle ilgilenme. Küçük çocukları kol mesafesinde tut.',
        },
        {
          ikon: 'lock-outline',
          baslik: 'Suya izinsiz erişimi önle.',
          aciklama: 'Ev havuzunda dört tarafı çevrili çit ve kendiliğinden kapanıp kilitlenen kapı kullan. Havuz kullanılmıyorken oyuncakları kaldır.',
        },
        {
          ikon: 'lifebuoy',
          baslik: 'Yardım donanımını bul.',
          aciklama: 'Can simidi, uzatma çubuğu, cankurtaran ve varsa otomatik şok cihazının yerini öğren. Havuzun açık adresini bil.',
        },
        {
          ikon: 'waves',
          baslik: 'Derinliği kontrol et.',
          aciklama: 'Sığ bölümle derin kısmın sınırını göster. Sadece izin verilen yerde dal. Yüzme bilmeyenleri derin kısma yönlendirme.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Oyuncağı güvenlik aracı sayma.',
          aciklama: 'Şişme kolluk, simit veya yatak gözetimin yerini tutmaz. Gerekiyorsa kişinin bedenine uygun onaylı can yeleği kullan.',
        },
      ],
      guvenliIpuclari: ['Bir gözcü seç.', 'Yakında kal.', 'Ekipmanı öğren.'],
      kacinilmasiGerekenler: ['Telefona bakma.', 'Sığ suya dalma.', 'Oyuncağa güvenme.'],
      ozelDurum: {
        ikon: 'account-group-outline',
        baslik: 'Gözetimi nasıl devredeceksin?',
        aciklama: 'Sıradaki yetişkine çocuğu göster. Görevi aldığını sözlü olarak doğrulamasını bekle. Herkesin izlediği varsayımı çocuğu gözetimsiz bırakabilir.',
      },
      kaynak: 'CDC • Amerikan Kızılhaçı • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Havuzda Boğulma Tehlikesi',
      ozet: 'Kişi bağırmadan da suya batabilir. Cankurtarana seslen, 112’yi arat ve güvenli kenardan yüzen bir destek ulaştır.',
      yapilacaklar: [
        {
          ikon: 'bullhorn-outline',
          baslik: 'Kişiyi işaret ederek yardım iste.',
          aciklama: 'Cankurtaranı yüksek sesle uyar. Gözünü kişiden ayırma. Kalabalıktaysan belirli birine 112’yi aramasını söyle.',
        },
        {
          ikon: 'lifebuoy',
          baslik: 'Kenardan uzat veya at.',
          aciklama: 'Sabit bir konumdan uzatma çubuğu uzat ya da can simidi at. Kendini suya çekilebileceğin bir pozisyona sokma.',
        },
        {
          ikon: 'cancel',
          baslik: 'Eğitimsizsen suya atlama.',
          aciklama: 'Zor durumdaki kişi sana tutunup seni de batırabilir. Güvenli kenardan yardımı sürdür ve kurtarıcıya yer aç.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Sudan çıkınca nefesine bak.',
          aciklama: 'Tepki vermiyor ve normal solumuyorsa 112’yi hoparlöre al. Görevlinin talimatıyla hemen canlandırmaya başla.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Soluk desteğinin önemini bil.',
          aciklama: 'Boğulmada oksijensizlik ön plandadır. Eğitimliysen kurtarıcı soluklarla göğüs basılarını uygula. Soluk veremiyorsan basıyı geciktirme.',
        },
      ],
      guvenliIpuclari: ['Görevliyi uyar.', 'Can simidi at.', '112’yi arat.'],
      kacinilmasiGerekenler: ['Peşinden atlama.', 'Su çıkarmaya çalışma.', 'Yardımı geciktirme.'],
      ozelDurum: {
        ikon: 'flash-outline',
        baslik: 'Otomatik şok cihazı varsa',
        aciklama: 'Birine cihazı getirt. Kişi sudan çıktıktan sonra göğsünü hızla kurula, pedleri yerleştir ve sesli talimatları izle. Canlandırmayı gereksiz yere kesme.',
      },
      kaynak: 'CDC • Amerikan Kızılhaçı • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Havuzdan Çıkarıldıktan Sonra',
      ozet: 'Su altında nefes alamayan kişiyi iyi görünse bile sağlık ekibi değerlendirmeli. Yardım gelene kadar solunumu izle.',
      yapilacaklar: [
        {
          ikon: 'heart-pulse',
          baslik: 'Solunumu tekrar kontrol et.',
          aciklama: 'Bilinci kapalıysa 112’ye bildir. Normal solunumu yoksa canlandırmaya başla. Tek tük düzensiz iç çekmeyi normal solunum sayma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Hava yolunu koru.',
          aciklama: 'Nefes alıyor ama tepki vermiyorsa görevlinin yönlendirmesini izle. Baş veya boyun darbesi şüphesini özellikle söyle.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Isı kaybını azalt.',
          aciklama: 'Islak giysiyi uygun ortamda değiştir. Kuru örtüyle sar ve yüzünü açık tut. Üşüyen kişiyi yalnız bırakma.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Yeni belirtileri hemen bildir.',
          aciklama: 'Artan öksürük, hızlı soluma, morarma veya uyandırmakta güçlük acildir. Sağlık ekibine belirtilerin ne zaman başladığını söyle.',
        },
        {
          ikon: 'cancel',
          baslik: 'Olay süresini aktar.',
          aciklama: 'En son ne zaman normal görüldüğünü, suda tahminen ne kadar kaldığını ve hangi ilk yardımın uygulandığını anlat.',
        },
      ],
      guvenliIpuclari: ['Nefesini izle.', 'Kuru örtü kullan.', 'Süreyi bildir.'],
      kacinilmasiGerekenler: ['Karnına basma.', 'Yalnız bırakma.', 'Tekrar yüzdürme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Sudan sonra kusarsa',
        aciklama: 'Solunumu korumak için 112’nin yönlendirmesini izle. Suyu dışarı çıkarmak için karnına bastırma, kişiyi baş aşağı çevirme. Nefesini yeniden kontrol et.',
      },
      kaynak: 'CDC • Amerikan Kızılhaçı • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'binada-cokme-tehlikesi',
    kategori: 'kurtarma',
    ad: 'Binada çökme tehlikesi',
    ikon: 'home-city-outline',
    oncesi: {
      baslik: 'Çökme Belirtilerini Tanı',
      ozet: 'Yeni ve hızla büyüyen çatlaklar, sarkan döşeme veya yer değiştiren taşıyıcılar acil değerlendirme gerektirebilir.',
      yapilacaklar: [
        {
          ikon: 'eye-outline',
          baslik: 'Ani değişikliklere dikkat et.',
          aciklama: 'Yeni bir eğilme, artan çatırdama veya birkaç kapının aynı anda sıkışmasını önemse. Nedeni anlamak için duvarı kazıma.',
        },
        {
          ikon: 'hard-hat',
          baslik: 'Taşıyıcıları koru.',
          aciklama: 'Kolon, kiriş ve taşıyıcı duvarlara izinsiz müdahale gördüğünde güvenli yerden bina sorumlusuna ve ilgili idareye bildir.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Kazı ve tadilat etkisini izle.',
          aciklama: 'Komşu kazı sırasında binada yeni oturma veya çatlak fark edersen ekibe haber ver. Aktif tehlikede inceleme beklemeden uzaklaş.',
        },
        {
          ikon: 'door-open',
          baslik: 'Kaçış yolunu açık tut.',
          aciklama: 'Merdiven ve ortak koridoru eşyadan arındır. Alternatif güvenli çıkışı ve binadan uzaktaki buluşma yerini öğren.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yardımla çıkışı planla.',
          aciklama: 'Çocuk, yaşlı ve hareket desteği gereken kişiler için refakatçi belirle. Ailenle dışarıda nasıl sayım yapacağını konuş.',
        },
      ],
      guvenliIpuclari: ['Değişimi bildir.', 'Çıkışı açık tut.', 'Buluşma yeri seç.'],
      kacinilmasiGerekenler: ['Duvarı kazıma.', 'Kolona müdahale etme.', 'Hasarı deneme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Tek bir çatlak ne anlatır?',
        aciklama: 'Görünüş veya genişlik tek başına teşhis koydurmaz. Yeni ve hızla ilerleyen hasarda öncelik güvenli uzaklaşmadır. Yapı güvenliğine uzman karar verir.',
      },
      kaynak: 'New York Acil Durum Yönetimi • AFAD • FEMA',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Binada Çökme Başlıyor',
      ozet: 'Deprem sarsıntısı yoksa ve yol açıksa hemen güvenli çıkıştan uzaklaş. Aktif deprem sarsıntısı sırasında önce Çök–Kapan–Tutun.',
      yapilacaklar: [
        {
          ikon: 'bullhorn-outline',
          baslik: 'Yakındakileri uyar.',
          aciklama: 'Yüksek sesle tehlikeyi söyle. Her kata çıkarak insan arama. Eşya toplamak için zaman kaybetme.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Sağlam çıkışı kullan.',
          aciklama: 'Güvenliyse açık merdivenden çık. Hasarlı sahanlığı aşma ve asansöre binme. Kapı önünde durma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Çıkamıyorsan başını koru.',
          aciklama: 'Düşen parçalardan ve camlardan korun. Önündeki hasarlı yapı elemanlarını itme. Mümkünse 112’ye kat ve odanı söyle.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Dışarıdaysan cepheden uzaklaş.',
          aciklama: 'Cam, tabela, balkon ve duvar parçalarının düşebileceği alanı terk et. Bitişikteki yapılara ve kopan kablolara yaklaşma.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: '112’ye açık adres ver.',
          aciklama: 'Bina, blok, giriş ve kat sayısını tarif et. İçeride kalan kişi sayısını biliyorsan söyle. Gaz kokusu veya yangın varsa belirt.',
        },
      ],
      guvenliIpuclari: ['Güvenliyse çık.', 'Cepheden uzaklaş.', 'Başını koru.'],
      kacinilmasiGerekenler: ['Asansöre binme.', 'Eşya alma.', 'Hasarı itme.'],
      ozelDurum: {
        ikon: 'flashlight',
        baslik: 'Enkaz altında kaldıysan',
        aciklama: 'Ağzını ve burnunu kumaşla koru. Toz kaldıracak hareketi azalt. Düdükle veya boruya aralıklı vurarak yerini bildir. Kibrit veya çakmak yakma.',
      },
      kaynak: 'New York Acil Durum Yönetimi • AFAD • FEMA',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Bina Çökmesinden Sonra',
      ozet: 'Kalan bölümler de çökebilir. Enkazın üzerine çıkma. Güvenli yerden kurtarma ekiplerine bilgi ver.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Güvenli yerde sayım yap.',
          aciklama: 'Binada olabilecek kişileri ve en son bulundukları katı, daireyi veya odayı belirt. Emin olmadığın sayıyı tahmin olarak aktar.',
        },
        {
          ikon: 'ear-hearing',
          baslik: 'Duyduğun sesi ekiplere bildir.',
          aciklama: 'Sesin geldiği yönü ve zamanı not et. Sessizlik istendiğinde çevreyi sustur. Kendi başına ağır parçaları kaldırma.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'İkincil tehlikeyi fark et.',
          aciklama: 'Kopuk tel, duman, su kaçağı veya gaz kokusu varsa daha uzağa geç. Açık alev kullanma. İhbarı güvenli yerden yap.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'Kurtarma yolunu boş bırak.',
          aciklama: 'Araç ve kalabalığı çalışma bölgesinden uzak tut. Ekiplerin kullandığı girişlere malzeme veya araç bırakma.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Giriş için ayrı onay bekle.',
          aciklama: 'Kısmen ayakta kalan binaya veya hasar görmüş komşu yapıya eşya almak için girme. Geçici barınma duyurularını takip et.',
        },
      ],
      guvenliIpuclari: ['Son yeri bildir.', 'Sessizliği koru.', 'Yolu açık bırak.'],
      kacinilmasiGerekenler: ['Enkaza çıkma.', 'Parça kaldırma.', 'Binaya girme.'],
      ozelDurum: {
        ikon: 'map-marker-outline',
        baslik: 'Yakınınla son temas kurduysan',
        aciklama: 'Telefonla ulaştığın zamanı, söylediklerini ve tarif ettiği yeri doğrudan ekibe bildir. Tekrar tekrar arayıp telefonunun pilini tüketme.',
      },
      kaynak: 'New York Acil Durum Yönetimi • AFAD • FEMA',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'donmus-suda-buz-kirilmasi',
    kategori: 'kurtarma',
    ad: 'Donmuş suda buz kırılması',
    ikon: 'snowflake-melt',
    oncesi: {
      baslik: 'Donmuş Suya Yaklaşmadan',
      ozet: 'Göl veya göletin yüzeyi sağlam görünse bile buz aynı kalınlıkta olmayabilir. En güvenli yol kıyıda kalmaktır.',
      yapilacaklar: [
        {
          ikon: 'cancel',
          baslik: 'Buzun üzerine çıkma.',
          aciklama: 'Kestirme yol olarak kullanma. Daha önce birinin geçmiş olması veya yüzeyde ayak izi bulunması güvence vermez.',
        },
        {
          ikon: 'waves',
          baslik: 'Kıyıdan güvenli mesafe bırak.',
          aciklama: 'Kar, suyun başladığı yeri gizleyebilir. Akıntı ve su girişleri de bazı kesimlerde buzu alttan zayıflatabilir.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocuklarla sınırı konuş.',
          aciklama: 'Buzun üzerinde kalan topu veya oyuncağı almak için adım atmamalarını söyle. Göl çevresinde yakın gözetim sağla.',
        },
        {
          ikon: 'dog',
          baslik: 'Köpeği tasmalı tut.',
          aciklama: 'Hayvanın buza çıkmasını önle. Suya düşerse peşinden gitme. Kıyıdan güvenli bir noktada kalıp yardım iste.',
        },
        {
          ikon: 'lifebuoy',
          baslik: 'Kıyıdaki yardım araçlarını bul.',
          aciklama: 'Can simidinin ve kurtarma ipinin yerini öğren. Acil durumda tarif etmek için park adını ve giriş kapısını bil.',
        },
      ],
      guvenliIpuclari: ['Kıyıda kal.', 'Çocukları izle.', 'Simit yerini öğren.'],
      kacinilmasiGerekenler: ['Buzu test etme.', 'İzleri takip etme.', 'Peşinden atlama.'],
      ozelDurum: {
        ikon: 'phone-in-talk-outline',
        baslik: 'Biri buzu kırıp suya düşerse',
        aciklama: 'Kıyıdan 112’yi ara. Gözünü kişiden ayırma. Varsa yüzen bir destek at. Kurtarmak için buzun üstüne çıkma.',
      },
      kaynak: 'Minnesota DNR • Londra İtfaiyesi • CDC',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Buz Kırıldı, Suya Düştüm',
      ozet: 'Önce başını suyun üzerinde tut. Soluk alıp verişini kontrol etmeye çalış ve geldiğin yöne dön.',
      yapilacaklar: [
        {
          ikon: 'weather-windy',
          baslik: 'Solunumunu toparla.',
          aciklama: 'Soğuk su ilk anda istemsizce nefes almana neden olabilir. Yüzünü sudan uzak tut. Yardım için seslen.',
        },
        {
          ikon: 'restore',
          baslik: 'Geldiğin kenarı bul.',
          aciklama: 'Az önce seni taşıyan buzun bulunduğu tarafa dön. Gereksiz yere uzak bir kenara yüzerek gücünü tüketme.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Kollarını buzun üzerine uzat.',
          aciklama: 'Ellerini ve ön kollarını kırılmamış kenara yay. Gövdeni su yüzeyine yaklaştırmaya çalış.',
        },
        {
          ikon: 'waves',
          baslik: 'Ayaklarını çırparak yataylaş.',
          aciklama: 'Bacaklarını arkaya uzatıp yüzme hareketi yap. Kollarınla kendini çekerek göğsünü buzun üzerine kaydır.',
        },
        {
          ikon: 'arrow-left-right',
          baslik: 'Çıkınca ayağa kalkma.',
          aciklama: 'Ağırlığını yaymak için yatay kal. Açılan delikten geldiğin yönde yuvarlanarak uzaklaş ve güvenli kıyıya ulaş.',
        },
      ],
      guvenliIpuclari: ['Nefesini düzenle.', 'Kollarını yay.', 'Yatay kal.'],
      kacinilmasiGerekenler: ['Giysileri suda çıkarma.', 'Hemen ayağa kalkma.', 'Boşuna çırpınma.'],
      ozelDurum: {
        ikon: 'lifebuoy',
        baslik: 'Kendini yukarı çekemiyorsan',
        aciklama: 'Kollarını kenara yayarak yüzünü suyun üzerinde tut. Gücünü koru ve seslen. Kıyıdan atılan can simidine veya ipe tutun.',
      },
      kaynak: 'Minnesota DNR • Londra İtfaiyesi • CDC',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Buzlu Sudan Çıkınca',
      ozet: 'Sudan çıkınca vücut ısısı düşmeye devam edebilir. Kişiyi nazikçe korunaklı yere al ve 112’den yardım iste.',
      yapilacaklar: [
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Soğuk suya düşüldüğünü bildir.',
          aciklama: 'Konumu, tahmini süreyi ve kişinin nefes alıp almadığını söyle. Su altında kaldıysa bunu mutlaka belirt.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Bilinci ve nefesi izle.',
          aciklama: 'Tepki yoksa 112’yi hoparlöre al. Normal solumuyorsa görevlinin yönlendirmesiyle canlandırmaya başla.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Kuru örtüyle sar.',
          aciklama: 'Rüzgârdan korunmuş yerde ıslak giysileri nazikçe çıkar. Kuru katlarla gövdeyi ve başı ört, yüzü açık tut.',
        },
        {
          ikon: 'snowflake-thermometer',
          baslik: 'Yavaş ve nazik ısıt.',
          aciklama: 'Önce gövdeyi sıcak tut. Kol ve bacakları ovalama. Sıcak banyo, doğrudan ısıtıcı veya alkol kullanma.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yanından ayrılma.',
          aciklama: 'Kafa karışıklığı, uyku hâli veya konuşmada bozulmayı ekibe ilet. Bilinci bulanık kişiye yiyecek veya içecek verme.',
        },
      ],
      guvenliIpuclari: ['Nazikçe hareket et.', 'Kuru örtü kullan.', 'Solunumu izle.'],
      kacinilmasiGerekenler: ['Ovalama.', 'Sıcak duşa sokma.', 'Yalnız bırakma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Titreme durduysa',
        aciklama: 'Kişi hâlâ çok soğuk ve uykuluysa titremenin kesilmesi tehlikeli olabilir. Solunumu izlemeyi sürdür ve değişikliği 112’ye bildir.',
      },
      kaynak: 'Minnesota DNR • Londra İtfaiyesi • CDC',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'teknenin-alabora-olmasi',
    kategori: 'kurtarma',
    ad: 'Teknenin alabora olması',
    ikon: 'sail-boat-sink',
    oncesi: {
      baslik: 'Tekneyle Açılmadan Önce',
      ozet: 'Alabora, teknenin devrilmesidir. Suya düştükten sonra can yeleği giymek çok zor olabilir. Yeleğini ayrılmadan tak.',
      yapilacaklar: [
        {
          ikon: 'lifebuoy',
          baslik: 'Can yeleğini bedenine göre seç.',
          aciklama: 'Her yolcu için uygun beden ve kullanım koşuluna göre yelek bulundur. Tüm tokaları bağla. Çocuklara yetişkin yeleği giydirme.',
        },
        {
          ikon: 'weather-pouring',
          baslik: 'Deniz tahminine bak.',
          aciklama: 'Rüzgâr, dalga ve görüş koşullarını kontrol et. Tekne veya deneyimin için elverişsiz koşullarda açılmayı ertele.',
        },
        {
          ikon: 'anchor',
          baslik: 'Yükü dengeli yerleştir.',
          aciklama: 'Teknenin kişi ve yük sınırını aşma. Ağırlığı dengeli dağıt. Küçük teknede ayağa kalkıp aniden yer değiştirme.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Rotanı karada birine bırak.',
          aciklama: 'Kalkış yerini, rotayı, teknedeki kişi sayısını ve tahmini dönüş saatini paylaş. Gecikirsen kimin yardım çağıracağını kararlaştır.',
        },
        {
          ikon: 'broadcast',
          baslik: 'İletişim araçlarını hazırla.',
          aciklama: 'Telefonu su geçirmez kılıfta erişilebilir tut. Varsa deniz telsizini kontrol et. Can simidi ve düdüğün yerini yolculara göster.',
        },
      ],
      guvenliIpuclari: ['Yeleği giy.', 'Rotanı paylaş.', 'Yükü dengele.'],
      kacinilmasiGerekenler: ['Kapasiteyi aşma.', 'Ani yer değiştirme.', 'Fırtınada açılma.'],
      ozelDurum: {
        ikon: 'snowflake-thermometer',
        baslik: 'Hava sıcak olsa bile',
        aciklama: 'Su çok daha soğuk olabilir. Ani soğuk, nefesini ve yüzme gücünü etkiler. İyi yüzücüler de seyir boyunca can yeleği giymeli.',
      },
      kaynak: 'Sahil Güvenlik • Minnesota DNR • CDC • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Tekne Alabora Oldu',
      ozet: 'Önce yüzünü suyun üzerinde tut ve nefesini toparla. Tekne yüzüyorsa ve yakınında kalmak güvenliyse tekneyle kal.',
      yapilacaklar: [
        {
          ikon: 'weather-windy',
          baslik: 'İlk anda yüzmeye zorlama.',
          aciklama: 'Soğuk su nefesini hızlandırabilir. Yeleğinin desteğini kullan veya yüzen bir parçaya tutun. Önce solunumunu dengele.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Herkesi say.',
          aciklama: 'Yakındakilere seslen. Eksik kişi varsa en son görüldüğü yeri aklında tut. Devrilen teknenin altına dalma.',
        },
        {
          ikon: 'anchor',
          baslik: 'Güvenliyse tekneye tutun.',
          aciklama: 'Yüzen gövde, arama ekipleri için tek kişiden daha görünürdür. Tehlike yoksa vücudunu olabildiğince sudan çıkar.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Yardım çağrısı yap.',
          aciklama: 'Telefon çalışıyorsa 112’ye konum ve kişi sayısını bildir. Deniz telsizi kullanabiliyorsan VHF kanal 16’dan tehlike çağrısı yap.',
        },
        {
          ikon: 'lifebuoy',
          baslik: 'Gücünü ve ısını koru.',
          aciklama: 'Yeleğini çıkarma. Yakındaki kişilerle bir arada kal. Düdükle veya uzaktaki ekibin görebileceği bir işaretle dikkat çek.',
        },
      ],
      guvenliIpuclari: ['Yüzünü yukarıda tut.', 'Kişileri say.', 'Sinyal ver.'],
      kacinilmasiGerekenler: ['Tekne altına dalma.', 'Yeleği çıkarma.', 'Uzağa yüzme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Teknenin yanında kalmak tehlikeliyse',
        aciklama: 'Yangın, çalışan pervane veya sıkışma tehlikesinden uzaklaş. Başka bir yüzer desteğe tutun. Uzak kıyıya yüzerek gücünü tüketme.',
      },
      kaynak: 'Sahil Güvenlik • Minnesota DNR • CDC • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Tekneden Kurtarıldıktan Sonra',
      ozet: 'Sudan çıkan kişi üşüyebilir veya sonradan solunum sorunu yaşayabilir. Kurtarma ekibine kimlerin su altında kaldığını bildir.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Kişi sayısını doğrula.',
          aciklama: 'Kurtarılanları başlangıçtaki yolcu listesiyle karşılaştır. Kayıp kişinin yelek rengini, yerini ve en son görüldüğü saati bildir.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Solunumu hemen değerlendir.',
          aciklama: 'Kişi tepki vermiyorsa 112’ye bildir. Normal solumuyorsa görevlinin yönlendirmesiyle vakit kaybetmeden canlandırmaya başla.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Isı kaybını azalt.',
          aciklama: 'Korunaklı yerde ıslak giysileri çıkarıp kuru örtü kullan. Çok soğumuş kişiyi nazikçe taşı. Uzuvlarını ovalama.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Sağlık değerlendirmesi iste.',
          aciklama: 'Suda nefessiz kalan kişiyi sağlık ekibine bildir. Öksürük, hızlı soluma veya uyku hâli olursa hemen 112’ye haber ver.',
        },
        {
          ikon: 'anchor',
          baslik: 'Tekneyi almak için dönme.',
          aciklama: 'Yüzen parçaların yerini ve olası yakıt sızıntısını görevlilere anlat. Teknenin alınmasını yetkili ekiplere bırak.',
        },
      ],
      guvenliIpuclari: ['Sayımı tamamla.', 'Sıcak tut.', 'Solunumu izle.'],
      kacinilmasiGerekenler: ['Ovalama.', 'Ters çevirme.', 'Suya geri dönme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Kişi su yuttuysa',
        aciklama: 'Suyu çıkarmaya çalışarak kişiyi ters çevirme veya karnına bastırma. Solunumunu izlemeye devam et ve 112’nin yönlendirmesine uy.',
      },
      kaynak: 'Sahil Güvenlik • Minnesota DNR • CDC • NHS',
      kontrolEdilecek: true,
    },
  },
];

// kurtarma.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = {
  'asansorde-mahsur-kalma': {
    baslik: 'Asansöre Binmeden Önce',
    ozet: 'Kapı açıldığında kabinin katta olduğunu ve zeminin eşikle aynı seviyede durduğunu kontrol et. Arızalı asansöre binme.',
    yapilacaklar: [
      {
        ikon: 'weight',
        baslik: 'Kapasite sınırını oku.',
        aciklama: 'Kabin içindeki kişi ve ağırlık sınırını aşma. Büyük yük, tekerlekli sandalye veya bebek arabası için yeterli alan bırak.',
      },
      {
        ikon: 'eye-outline',
        baslik: 'Adım atmadan önce bak.',
        aciklama: 'Kabin kat hizasında değilse veya kapı düzgün kapanmıyorsa kullanma. Arızayı bina yönetimine bildir.',
      },
      {
        ikon: 'hand-back-right-outline',
        baslik: 'Kapıyı düğmeyle açık tut.',
        aciklama: 'Gerekiyorsa kapı açma düğmesine bas. Kapanan kapının arasına el, ayak veya çanta uzatma. Çocuğu yanında tut.',
      },
      {
        ikon: 'bell-ring-outline',
        baslik: 'Yardım düğmesini bul.',
        aciklama: 'Zil işaretli alarmı, kabin içi konuşma sistemini ve yazılı asansör numarasını kontrol et. Binanın adresini bil.',
      },
      {
        ikon: 'fire',
        baslik: 'Yangında asansöre binme.',
        aciklama: 'Yangın veya depremden sonra asansör hizmet dışı kalabilir. Yetkili yönlendirmesiyle binanın güvenli tahliye yolunu kullan.',
      },
    ],
    guvenliIpuclari: ['Seviyeyi kontrol et.', 'Alarmı bul.', 'Kapasiteye uy.'],
    kacinilmasiGerekenler: ['Kapıyı elle tutma.', 'Boşluğa eğilme.', 'Arızalı kabine binme.'],
    ozelDurum: {
      ikon: 'alert-circle-outline',
      baslik: 'Kapı açılıyor ama kabin görünmüyorsa',
      aciklama: 'Boşluğa eğilme. Çevredekileri uzaktan uyar, bina sorumlusuna haber ver ve düşme tehlikesi varsa 112’yi ara.',
    },
    kaynak: 'New York Yapı Dairesi • ABD İçişleri Bakanlığı • 112',
    kontrolEdilecek: true,
  },
  'rip-akintisi': {
    baslik: 'Denize Girmeden Önce',
    ozet: 'Çeken akıntı yüzücüyü kıyıdan açığa taşır. Güçlü bir yüzücü olsan bile güvenli bölgeyi cankurtarana sor.',
    yapilacaklar: [
      {
        ikon: 'flag-outline',
        baslik: 'Bayrakları ve uyarıları kontrol et.',
        aciklama: 'Kırmızı bayrak varsa veya yüzme yasaklandıysa denize girme. Uyarı levhalarını okumadan kıyıdan uzaklaşma.',
      },
      {
        ikon: 'lifebuoy',
        baslik: 'Cankurtaranlı plajı seç.',
        aciklama: 'Görevlinin yerini ve çalışma saatini öğren. Sadece yüzmeye ayrılmış, gözetilen bölümde suya gir.',
      },
      {
        ikon: 'waves',
        baslik: 'Sakin görünen aralığa dikkat et.',
        aciklama: 'Kırılan dalgaların arasındaki boşluk, farklı renkte su veya açığa taşınan köpük akıntı işareti olabilir.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Birlikte yüz.',
        aciklama: 'Yalnız girme. Küçük çocukları sudayken bir yetişkin kol mesafesinden izlesin. Şişme oyuncak gözetimin yerini tutmaz.',
      },
      {
        ikon: 'map-marker-outline',
        baslik: 'Yardım noktasını belirle.',
        aciklama: 'Plajın adını, giriş numarasını ve en yakın can simidini öğren. Grupta kıyıdan gözlem yapacak birini belirle.',
      },
    ],
    guvenliIpuclari: ['Bayrağa bak.', 'Görevliye danış.', 'Birlikte yüz.'],
    kacinilmasiGerekenler: ['Dalgakırana yaklaşma.', 'Yasak bölgeye girme.', 'Şişme yatağa güvenme.'],
    ozelDurum: {
      ikon: 'weather-windy',
      baslik: 'Dalgalı ve rüzgârlı havada',
      aciklama: 'Kıyıda koşullar hızla değişebilir. Akıntıyı anlamak için suya girip deneme yapma. İşaret göremesen de tehlike olabilir.',
    },
    kaynak: 'AFAD • NOAA • NHS',
    kontrolEdilecek: true,
  },
  'tipide-mahsur-kalma': {
    baslik: 'Kar ve Tipiden Önce',
    ozet: 'Görüşün kapanması, yolların buzlanması ve elektrik kesintisi için hazırlık yap. Zorunlu olmayan yolculuğu ertele.',
    yapilacaklar: [
      {
        ikon: 'weather-snowy',
        baslik: 'Yol durumunu izle.',
        aciklama: 'Güzergâhtaki yağışı ve kapalı yolları kontrol et. Gideceğin yeri ve tahmini varış saatini bir yakınına bildir.',
      },
      {
        ikon: 'car',
        baslik: 'Aracını kışa hazırla.',
        aciklama: 'Lastik, akü, yakıt, silecek ve cam suyu kontrolünü yaptır. Zinciri ve nasıl takılacağını önceden öğren.',
      },
      {
        ikon: 'bag-personal-outline',
        baslik: 'Araçta kış çantası bulundur.',
        aciklama: 'Battaniye, su, dayanıklı yiyecek, fener, yedek şarj, reflektör, kürek ve kuru giysi hazırla.',
      },
      {
        ikon: 'tshirt-crew-outline',
        baslik: 'Kuru ve kat kat giyin.',
        aciklama: 'Rüzgâr geçirmeyen dış kat, bere, eldiven ve suya dayanıklı ayakkabı seç. Islanan giysiyi değiştirmek için yedek al.',
      },
      {
        ikon: 'home-outline',
        baslik: 'Isınma sistemini kontrol ettir.',
        aciklama: 'Baca ve ısıtıcıların bakımını yaptır. Karbonmonoksit alarmını test et. Kesinti için güvenli bir ısınma planı kur.',
      },
    ],
    guvenliIpuclari: ['Güzergâhını paylaş.', 'Telefonu şarj et.', 'Kuru çorap bulundur.'],
    kacinilmasiGerekenler: ['Kapalı yola girme.', 'Islak kıyafetle kalma.', 'Evde mangal yakma.'],
    ozelDurum: {
      ikon: 'fire',
      baslik: 'Elektrik kesilirse',
      aciklama: 'Mangal, kamp ocağı veya jeneratörü evde ya da garajda çalıştırma. Kapı açık olsa bile kokusuz karbonmonoksit birikebilir.',
    },
    kaynak: 'ABD Ulusal Hava Servisi • NHTSA • CDC',
    kontrolEdilecek: true,
  },
  'enkaz-altinda-kalma': {
    baslik: 'Enkaz Riskine Karşı Hazırlık',
    ozet: 'Bulunduğun binayı tanı. Arama ekiplerine adresini ve içeride kimlerin olduğunu nasıl bildireceğini önceden düşün.',
    yapilacaklar: [
      {
        ikon: 'office-building-outline',
        baslik: 'Bina güvenliğini uzmanla değerlendir.',
        aciklama: 'Yapısal güvenlik için yetkili bir uzmana başvur. Gözle görülür hasarı yönetime bildir. Hasarlı yapıya girme.',
      },
      {
        ikon: 'wrench-outline',
        baslik: 'Düşebilecek eşyaları sabitle.',
        aciklama: 'Rafları, dolapları ve ağır cihazları uygun şekilde duvara sabitle. Uyuduğun alanın üzerine ağır eşya koyma.',
      },
      {
        ikon: 'flashlight',
        baslik: 'Düdük ve feneri yakınında tut.',
        aciklama: 'Yatağın yanında erişebileceğin yere düdük, fener ve sağlam ayakkabı koy. Pilleri düzenli kontrol et.',
      },
      {
        ikon: 'map-marker-outline',
        baslik: 'Adresini çevrimdışı kaydet.',
        aciklama: 'İlçe, mahalle, sokak, bina, blok, kat ve daire bilgilerini yaz. Ailedeki çocukların da tarif edebilmesini sağla.',
      },
      {
        ikon: 'message-text-outline',
        baslik: 'Kısa yardım mesajı hazırlığı yap.',
        aciklama: 'Adresini ve oda bilgisini içeren bir taslak sakla. Acil durumda kişi sayısını ve yaralanmayı ekle. Deneme ihbarı gönderme.',
      },
    ],
    guvenliIpuclari: ['Açık adresini öğren.', 'Düdüğü yakında tut.', 'Şarjını kontrol et.'],
    kacinilmasiGerekenler: ['Test ihbarı gönderme.', 'Çıkışı kapatma.', 'Ağır eşyayı üste koyma.'],
    ozelDurum: {
      ikon: 'phone-outline',
      baslik: '112’ye ulaşmayı önceden öğren',
      aciklama: 'Konuşabiliyorsan arama daha hızlıdır. Konuşamıyorsan 112’ye SMS gönderebilirsin. SMS’in iletilmesi için SIM kart ve şebeke bağlantısı gerekir.',
    },
    kaynak: 'AFAD • 112 • Dünya Sağlık Örgütü • Georgia Acil Durum Yönetimi',
    kontrolEdilecek: true,
  },
};

export default yeniSenaryolar;
