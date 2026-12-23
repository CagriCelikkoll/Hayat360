// Bu dosya "insan-kaynakli" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = [
  {
    id: 'metroda-duman-ve-tahliye',
    kategori: 'insan-kaynakli',
    ad: 'Metroda duman ve tahliye',
    ikon: 'subway-variant',
    oncesi: {
      baslik: 'Metro Yolculuğundan Önce',
      ozet: 'İstasyondaki ve trendeki güvenli çıkışlar farklıdır. Yeşil çıkış işaretlerini ve personelle haberleşme noktalarını öğren.',
      yapilacaklar: [
        {
          ikon: 'sign-direction',
          baslik: 'İstasyonda iki çıkışa bak.',
          aciklama: 'Kullandığın girişten başka hangi merdivenlerin açık alana ulaştığını gör. Acil çıkışları ve geçişleri eşyayla kapatma.',
        },
        {
          ikon: 'train',
          baslik: 'Peron çizgisinin gerisinde kal.',
          aciklama: 'Tren tamamen durana kadar yaklaşma. Raylara eşya düşerse inmek yerine istasyon görevlisine haber ver.',
        },
        {
          ikon: 'message-text-outline',
          baslik: 'Yardım sistemini bul.',
          aciklama: 'Vagondaki acil konuşma düğmesini ve varsa vagon numarasını fark et. Hat adını ve gidiş yönünü bil.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Ayrılma ihtimalini konuş.',
          aciklama: 'Çocuklara kaybolduklarında görevliyle konuşmayı öğret. Kapılar kapanırsa treni durdurmak için araya girmemelerini anlat.',
        },
        {
          ikon: 'ear-hearing',
          baslik: 'Anonsları duyabilecek durumda ol.',
          aciklama: 'Kulaklığın sesini azalt. Yönlendirmeleri izleyebilmek için ekran ve işaretlere dikkat et. Özel desteğe ihtiyacın varsa bildir.',
        },
      ],
      guvenliIpuclari: ['Çıkışları gör.', 'Vagonu öğren.', 'Anonsu dinle.'],
      kacinilmasiGerekenler: ['Çizgiyi geçme.', 'Kapıyı tutma.', 'Raylara inme.'],
      ozelDurum: {
        ikon: 'flash-outline',
        baslik: 'Tünelin içinde tren durursa',
        aciklama: 'Kapı aralığı veya yan taraftaki yürüme yolu serbest çıkış anlamına gelmez. Raylarda elektrik ve diğer hatlarda hareket olabilir.',
      },
      kaynak: 'Metro İstanbul • New York MTA • Washington Metro',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Metroda Duman Var',
      ozet: 'Dumandan uzaklaş ve personeli uyar. Tren tünelde durduysa kendi başına raylara inme. Anonsla verilen kaçış yolunu izle.',
      yapilacaklar: [
        {
          ikon: 'message-outline',
          baslik: 'Sürücüye veya görevliye haber ver.',
          aciklama: 'Vagon içi konuşma sistemini kullan. Hattı, yönü, son istasyonu, vagonu ve dumanın hangi bölümden geldiğini söyle.',
        },
        {
          ikon: 'arrow-left-right',
          baslik: 'Dumansız bölüme geç.',
          aciklama: 'Güvenli ve açık bir iç geçiş varsa dumandan uzaklaş. Vagonlar arasındaki dış bağlantıya çıkma ve kapıyı zorlamaya çalışma.',
        },
        {
          ikon: 'train',
          baslik: 'Tren tüneldeyse ekipleri dinle.',
          aciklama: 'Tren güvenli bir istasyona hareket edebilir. Raylara atlama. Tahliye emri gelirse yalnızca belirtilen geçişi kullan.',
        },
        {
          ikon: 'door-open',
          baslik: 'Perondaysan güvenli çıkışa yönel.',
          aciklama: 'İşaretli dumansız merdivenleri kullan. Asansöre yönelme. İtişmeden ilerle ve görevlinin kapattığı geçide girme.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Acil tehlikeyi 112’ye bildir.',
          aciklama: 'Tren içinde mi peronda mı olduğunu belirt. Yaralı veya mahsur kalanların konumunu bildir. Personelin anonslarını da izle.',
        },
      ],
      guvenliIpuclari: ['Personele bildir.', 'Dumandan uzaklaş.', 'Anonsu izle.'],
      kacinilmasiGerekenler: ['Raylara inme.', 'Kapıyı zorlama.', 'Dumana doğru gitme.'],
      ozelDurum: {
        ikon: 'wheelchair-accessibility',
        baslik: 'Merdiven kullanamıyorsan',
        aciklama: 'En yakın görevliye hangi desteğe ihtiyacın olduğunu söyle. Bulunduğun katı ve yakınındaki işareti paylaş. Belirlenen güvenli bekleme alanına geç.',
      },
      kaynak: 'Metro İstanbul • New York MTA • Washington Metro',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Metrodan Tahliye Sonrası',
      ozet: 'İstasyon kapılarında durmadan güvenli açık alana ilerle. Perona veya vagona geri dönme.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Gruptakileri kontrol et.',
          aciklama: 'Buluşma yerinde eksik kişi olup olmadığına bak. Ayrıldığınız son istasyon, vagon ve yönü personele bildir.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Duman soluduysan bildirim yap.',
          aciklama: 'Öksürük, boğazda yanma veya ses kısıklığı olmasa bile yoğun dumana maruz kaldığını sağlık ekibine söyle.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Acil belirtilerde hemen ara.',
          aciklama: 'Nefes darlığı, göğüs ağrısı, bayılma veya bilinç değişikliği varsa 112’yi ara. Tünel ya da istasyon adını ver.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'İstasyon girişini açık bırak.',
          aciklama: 'Merdiven başı, acil çıkış ve ambulans yolunda bekleme. Başkalarının güvenle dışarı çıkabilmesi için kalabalıktan ayrıl.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Sefer duyurusunu kontrol et.',
          aciklama: 'İşletmenin açtığı alternatif ulaşımı kullan. Unuttuğun eşyayı görevlilere bildir. Giriş izni olmadan istasyona dönme.',
        },
      ],
      guvenliIpuclari: ['Dışarıda buluş.', 'Teması bildir.', 'Girişi boş bırak.'],
      kacinilmasiGerekenler: ['Perona dönme.', 'Merdivende bekleme.', 'Bariyeri aşma.'],
      ozelDurum: {
        ikon: 'clipboard-list-outline',
        baslik: 'Birinin içeride kaldığını gördüysen',
        aciklama: 'Son gördüğün tabelayı, peron yönünü ve kişinin tarifini kurtarma ekibine aktar. Kendin aramak için tekrar aşağı inme.',
      },
      kaynak: 'Metro İstanbul • New York MTA • Washington Metro',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'ucaktan-acil-tahliye',
    kategori: 'insan-kaynakli',
    ad: 'Uçaktan acil tahliye',
    ikon: 'airplane-landing',
    oncesi: {
      baslik: 'Uçak Kalkmadan Önce',
      ozet: 'Aynı havayolunun uçaklarında bile çıkışlar değişebilir. Kendi koltuğundaki güvenlik kartını oku ve kabin ekibini dinle.',
      yapilacaklar: [
        {
          ikon: 'book-open-variant',
          baslik: 'Güvenlik gösterimini izle.',
          aciklama: 'Kemer tokasını, oksijen maskesini, can yeleğini ve tahliye işaretlerini öğren. Anlamadığın bir aşamayı kabin görevlisine sor.',
        },
        {
          ikon: 'door-open',
          baslik: 'Öndeki ve arkadaki çıkışı bul.',
          aciklama: 'Koltuğunla her iki çıkış arasında kaç sıra olduğunu say. Görüş azalırsa sıra sayısı güvenli çıkışa ulaşmana yardım edebilir.',
        },
        {
          ikon: 'bag-suitcase-outline',
          baslik: 'Eşyaları doğru kaldır.',
          aciklama: 'El bagajını onaylı bölmeye yerleştir. Ayak önündeki geçişe, çıkış yoluna veya koridora çanta bırakma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Kemerini doğru bağla.',
          aciklama: 'Kemeri kalçanın üzerinde alçaktan ve sıkıca bağla. Oturduğun sürece takılı tut. Tokayı nasıl açacağını kontrol et.',
        },
        {
          ikon: 'wheelchair-accessibility',
          baslik: 'Destek ihtiyacını önceden belirt.',
          aciklama: 'Hareket veya iletişim desteği gerekiyorsa ekibe söyle. Çıkış kapısı yanında oturuyorsan ve yardım edemeyeceksen ekibe bildir.',
        },
      ],
      guvenliIpuclari: ['Kartı oku.', 'Sıraları say.', 'Kemeri bağla.'],
      kacinilmasiGerekenler: ['Koridoru kapatma.', 'Anonsu atlama.', 'Çıkışı ezbere seçme.'],
      ozelDurum: {
        ikon: 'sofa-single-outline',
        baslik: 'Korunma pozisyonu neden değişir?',
        aciklama: 'Koltuğun yönü ve önündeki mesafe korunma şeklini etkileyebilir. Kendi güvenlik kartını incele. Anons gelirse ekibin gösterdiği pozisyonu al.',
      },
      kaynak: 'FAA • Birleşik Krallık Sivil Havacılık Kurumu',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Uçaktan Tahliye Emri Verildi',
      ozet: 'Tahliye komutuyla kemerini çöz. Çantanı bırak, en yakın kullanılabilir çıkışa git ve kabin ekibinin işaretlerini izle.',
      yapilacaklar: [
        {
          ikon: 'volume-high',
          baslik: 'Komutları dikkatle dinle.',
          aciklama: 'İniş öncesi verilen korunma komutuyla tahliye komutunu ayırt et. Hangi çıkışın kullanılacağını ekip yönlendirsin.',
        },
        {
          ikon: 'cancel',
          baslik: 'Tüm eşyalarını geride bırak.',
          aciklama: 'Üst dolabı açma. Elindeki çanta, telefon veya başka bir eşya geçişi yavaşlatabilir ve kaydırağa zarar verebilir.',
        },
        {
          ikon: 'door-open',
          baslik: 'Güvenli çıkışı kullan.',
          aciklama: 'En yakın açık çıkış arkanda olabilir. Duman varsa alçakta ilerle ve tabandaki yönlendirmeyi izle. Kapatılan çıkışı zorlama.',
        },
        {
          ikon: 'arrow-down',
          baslik: 'Kaydırağı talimata göre kullan.',
          aciklama: 'Ekip istediğinde yüksek topuklu ayakkabını çıkar. Ellerin boş olsun. Ayakların önde, bacakların bitişik şekilde kay.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Kaydırağın önünü hemen boşalt.',
          aciklama: 'Yere indiğinde durma. Arkadan gelecek yolculara yer aç ve görevlilerin gösterdiği güvenli noktaya ilerle.',
        },
      ],
      guvenliIpuclari: ['Komutu izle.', 'Ellerini boş tut.', 'Çıkışı boşalt.'],
      kacinilmasiGerekenler: ['Çanta alma.', 'Video çekme.', 'Dolabı açma.'],
      ozelDurum: {
        ikon: 'lifebuoy',
        baslik: 'Suya iniş olduysa',
        aciklama: 'Can yeleğinin yerini ve kullanımını güvenlik kartından izle. Şişirilebilir yeleği kabin içinde şişirme. Çıkışta ekibin talimatına uy.',
      },
      kaynak: 'FAA • Birleşik Krallık Sivil Havacılık Kurumu',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Uçaktan Çıktıktan Sonra',
      ozet: 'Uçaktan ve kurtarma araçlarının yolundan uzaklaş. Kabin ekibinin veya saha görevlilerinin gösterdiği yerde toplan.',
      yapilacaklar: [
        {
          ikon: 'airplane',
          baslik: 'Tehlikeli bölgelerden uzaklaş.',
          aciklama: 'Motorların, pervanelerin ve görünen yakıt sızıntısının yanından geçme. Ekiplerin işaret ettiği güvenli yönde ilerle.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Toplanma yerinde kal.',
          aciklama: 'Sayım için grubunla kal. Yanında oturan kişi veya bir yakın eksikse koltuk numarasını ve en son gördüğün yeri bildir.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Yaralanmaları sağlık ekibine göster.',
          aciklama: 'Kaydırakta düşme, başa darbe veya duman soluma olduysa anlat. Nefes darlığı veya bilinç değişikliğini hemen bildir.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'Ekiplerin yolunu açık tut.',
          aciklama: 'Piste, araç geçiş hattına veya uçak çevresine geri yürüme. Ekibin ulaşmanı istediği ulaşım aracını bekle.',
        },
        {
          ikon: 'bag-suitcase-outline',
          baslik: 'Kayıp eşyayı görevliye kaydettir.',
          aciklama: 'İlaç veya yardımcı cihaz içeride kaldıysa ekibe söyle. Eşyanı almak için hiçbir koşulda uçağa kendin geri girme.',
        },
      ],
      guvenliIpuclari: ['Toplanma yerine geç.', 'Sayımda kal.', 'Yarayı bildir.'],
      kacinilmasiGerekenler: ['Uçağa dönme.', 'Piste yürüme.', 'Motora yaklaşma.'],
      ozelDurum: {
        ikon: 'pill',
        baslik: 'Günlük ilacına ihtiyacın varsa',
        aciklama: 'İlacın adını, son kullanım saatini ve sıradaki dozu sağlık ekibine anlat. Yerine başka bir yolcunun ilacını kullanma.',
      },
      kaynak: 'FAA • Birleşik Krallık Sivil Havacılık Kurumu',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'feribotta-yangin',
    kategori: 'insan-kaynakli',
    ad: 'Feribotta yangın',
    ikon: 'ferry',
    oncesi: {
      baslik: 'Feribot Hareket Etmeden Önce',
      ozet: 'Her geminin toplanma yeri ve tahliye düzeni farklıdır. Yolcu salonuna geçince güvenlik anonsunu dinle ve planı incele.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Toplanma yerini bul.',
          aciklama: 'Güvertedeki toplanma işaretini ve sana ayrılan bölümü öğren. Aracını bıraktığın yerle acil toplanma noktası farklı olabilir.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'İki geçiş yolu belirle.',
          aciklama: 'Bulunduğun salondan toplanma yerine uzanan merdivenleri ve alternatif geçişi gör. Koridoru eşyalarla kapatma.',
        },
        {
          ikon: 'lifebuoy',
          baslik: 'Can yeleklerinin yerini öğren.',
          aciklama: 'Yeleklerin nereden alınacağını ve nasıl giyildiğini dinle. Çocuğa uygun yelek konusunda mürettebattan yardım iste.',
        },
        {
          ikon: 'car',
          baslik: 'Araç güvertesi kurallarını izle.',
          aciklama: 'Erişimin yasaklandığı seyir bölümünde aracına dönme. İlaç gibi gerekli eşyaları yolcu alanına geçmeden yanına al.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yardım ihtiyacını bildir.',
          aciklama: 'Merdivende desteğe veya sesli anons yerine başka bir uyarıya ihtiyacın varsa gemi görevlileriyle önceden görüş.',
        },
      ],
      guvenliIpuclari: ['Planı incele.', 'Yeleği öğren.', 'Merdiveni bul.'],
      kacinilmasiGerekenler: ['Araca dönme.', 'Koridoru kapatma.', 'Anonsu kaçırma.'],
      ozelDurum: {
        ikon: 'bell-ring-outline',
        baslik: 'Genel acil durum alarmı',
        aciklama: 'Gemilerde en az yedi kısa ve ardından bir uzun ses genel acil durum işareti olabilir. Anonsu dinle. Bu işaret tek başına denize atlama emri vermez.',
      },
      kaynak: 'Transport Canada • Stena Line • BC Ferries',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Feribotta Duman Var',
      ozet: 'Dumandan uzaklaş ve en yakın gemi görevlisini uyar. İşaretli güvenli yoldan yönlendirildiğin toplanma yerine git.',
      yapilacaklar: [
        {
          ikon: 'bell-ring-outline',
          baslik: 'Dumanın yerini bildir.',
          aciklama: 'Güverte numarasını, salonu veya yakındaki kapı işaretini söyle. Görevliye ulaşamıyorsan gemideki acil bildirim sistemini kullan.',
        },
        {
          ikon: 'door-open',
          baslik: 'Temiz havalı geçişi seç.',
          aciklama: 'Dumanla dolu koridora ya da araç güvertesine girme. Görevlilerin açık tuttuğu merdiveni kullan. Kapalı kapıları zorlama.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Eşyaları geride bırak.',
          aciklama: 'Çocukları yanında tut. Çantayı almak veya aracını çıkarmak için grubun tersine hareket etme. Merdivenlerde tutun.',
        },
        {
          ikon: 'lifebuoy',
          baslik: 'Can yeleği talimatını uygula.',
          aciklama: 'Görevlilerin gösterdiği yeleği alıp bağlarını kontrol et. Çocukların yeleğinin doğru oturduğunu mürettebata kontrol ettir.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yoklamaya katıl.',
          aciklama: 'Sana gösterilen alanda kal. Eksik kişinin adını ve son görüldüğü yeri söyle. Çevredekilerin anonsları duyabilmesi için sessiz ol.',
        },
      ],
      guvenliIpuclari: ['Görevliyi uyar.', 'Toplanma yerine git.', 'Yoklamaya katıl.'],
      kacinilmasiGerekenler: ['Aracına dönme.', 'Dumana girme.', 'Suya atlama.'],
      ozelDurum: {
        ikon: 'anchor',
        baslik: 'Gemiyi terk etme emri gelirse',
        aciklama: 'Yalnızca mürettebatın gösterdiği can kurtarma aracına, belirtilen sırayla geç. Kendi başına suya atlama veya filika indirmeye çalışma.',
      },
      kaynak: 'Transport Canada • Stena Line • BC Ferries',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Feribottan Tahliye Sonrası',
      ozet: 'Kurtarma aracında veya karada yeniden sayım yapılabilir. Grubunla kal ve sağlık sorunlarını görevliye bildir.',
      yapilacaklar: [
        {
          ikon: 'lifebuoy',
          baslik: 'Yeleğini erken çıkarma.',
          aciklama: 'Kurtarma aracında görevlinin gösterdiği yerde kal. Güvenli yere ulaşıp izin verilene kadar can yeleğini takılı tut.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Eksik kişiyi hemen bildir.',
          aciklama: 'Yanındaki kişinin hangi salonda veya araçta kaldığını ve en son ne zaman görüldüğünü anlat. Aramak için gemiye dönme.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Duman soluduğunu söyle.',
          aciklama: 'Öksürük, ses kısıklığı ve nefes darlığı sonradan belirebilir. Duman soluduysan sağlık değerlendirmesi iste.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Islak kişiyi sıcak tut.',
          aciklama: 'Korunaklı yerde ıslak giysiyi değiştir. Kuru örtü kullan. Şiddetli üşüme, dalgınlık veya solunum sorunu varsa hemen ekibe seslen.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Karada kaydını tamamla.',
          aciklama: 'Ayrılmadan önce yetkililere güvenli olduğunu bildir. Araç ve eşya teslimini işletmenin duyurduğu süreç üzerinden takip et.',
        },
      ],
      guvenliIpuclari: ['Yeleği koru.', 'Sayımı bekle.', 'Kontrol iste.'],
      kacinilmasiGerekenler: ['Gemiye dönme.', 'Filikada ayağa kalkma.', 'Habersiz ayrılma.'],
      ozelDurum: {
        ikon: 'phone-in-talk-outline',
        baslik: 'Kıyıya ekipten ayrı çıktıysan',
        aciklama: 'Güvenli yerden 112’yi ara. Gemi adı, sefer yönü, karaya çıktığın nokta ve yanında kaç kişi olduğunu söyle. Böylece arama ekibi bilgi alabilir.',
      },
      kaynak: 'Transport Canada • Stena Line • BC Ferries',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'akaryakit-istasyonu-yangini',
    kategori: 'insan-kaynakli',
    ad: 'Akaryakıt istasyonu yangını',
    ikon: 'gas-station',
    oncesi: {
      baslik: 'Yakıt Alırken Yangını Önleme',
      ozet: 'Yakıt buharı bir kıvılcımla tutuşabilir. Dolum alanında motoru kapat ve istasyon görevlisinin güvenlik uyarılarını izle.',
      yapilacaklar: [
        {
          ikon: 'car',
          baslik: 'Aracı sabitle ve motoru durdur.',
          aciklama: 'Yakıt almadan önce park frenini çek. Pompa çevresindeki uyarı işaretlerini ve istasyonun çıkış yönünü gör.',
        },
        {
          ikon: 'fire',
          baslik: 'Ateşi uzak tut.',
          aciklama: 'Pompa çevresinde sigara içme. Çakmak, kibrit veya kıvılcım çıkarabilecek bir araç kullanma.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Dolum sırasında araca girip çıkma.',
          aciklama: 'Koltukla sürtünme statik elektrik birikimine yol açabilir. Dolumu görevliye bırak ve ekipmana gereksiz yere dokunma.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Sızıntıyı fark edersen haber ver.',
          aciklama: 'Yere yakıt aktığını veya araçta yakıt kaçağı olduğunu görürsen görevliyi uyar. Motoru çalıştırmadan yardım iste.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocukları pompadan uzak tut.',
          aciklama: 'Araçlar arasında koşmalarına ve yakıt ekipmanına dokunmalarına izin verme. Yangında birlikte nereye çıkacağınızı belirle.',
        },
      ],
      guvenliIpuclari: ['Motoru durdur.', 'Sızıntıyı bildir.', 'Çıkışı öğren.'],
      kacinilmasiGerekenler: ['Sigara içme.', 'Pompayla oynama.', 'Yakıtı yıkama.'],
      ozelDurum: {
        ikon: 'water-outline',
        baslik: 'Yakıt zemine döküldüyse',
        aciklama: 'Sızıntının üzerinden yürüme veya aracı hareket ettirme. Kendi başına yıkamaya çalışma. Görevliye hangi pompanın etkilendiğini bildir.',
      },
      kaynak: 'Oklahoma Şirketler Komisyonu • PEI • USFA',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Yakıt Pompasında Alev Var',
      ozet: 'Hemen pompadan uzaklaş. Dolum tabancasını çıkarmaya veya aracı çalıştırmaya uğraşma. İstasyon görevlisini uyar.',
      yapilacaklar: [
        {
          ikon: 'bullhorn-outline',
          baslik: 'Görevliye seslen.',
          aciklama: 'Yangının hangi pompada olduğunu söyle. Acil durdurma ve yakıt akışını kesme işlemlerini istasyon görevlilerine bırak.',
        },
        {
          ikon: 'cancel',
          baslik: 'Dolum tabancasını yerinde bırak.',
          aciklama: 'Alev varsa tabancayı çekmek yanan yakıtı çevreye yayabilir. Hortuma uzanma ve aracın yakıt kapağını kapatmaya çalışma.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Herkesi alandan uzaklaştır.',
          aciklama: 'Tehlikeden uzak taraftan çık. Çocukları yanında tut. Yakıt sızıntısı, duman, hareketli araçlar ve diğer pompalardan uzaklaş.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli yerden 112’yi ara.',
          aciklama: 'İstasyonun adı, yol, gidiş yönü ve yangının araçta mı pompada mı olduğunu söyle. Yaralı veya yakında tanker varsa bildir.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Güvenli bölgede kal.',
          aciklama: 'Dumanın gitmediği ve ekipleri engellemeyeceğin uzak bir yerde bekle. Aracını kurtarmak veya görüntü çekmek için geri dönme.',
        },
      ],
      guvenliIpuclari: ['Uzaklaş.', 'Görevliyi uyar.', '112’yi ara.'],
      kacinilmasiGerekenler: ['Tabancayı çekme.', 'Motoru çalıştırma.', 'Alevlere yaklaşma.'],
      ozelDurum: {
        ikon: 'truck-outline',
        baslik: 'Tanker veya başka pompalar da riskteyse',
        aciklama: 'Daha uzağa çekil. Ekiplerin güvenlik sınırlarına uy. Aracın yanındaki eşyaları almak için yaklaşma. Başkalarını alana girmemeleri için uzaktan uyar.',
      },
      kaynak: 'Oklahoma Şirketler Komisyonu • PEI • USFA',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'İstasyon Yangınından Sonra',
      ozet: 'Görünür alev kalmasa da yakıt buharı ve sızıntı riski sürebilir. İtfaiye alanı açmadan içeri girme.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Grubu güvenli yerde say.',
          aciklama: 'Yanında gelenleri kontrol et. Eksik biri varsa hangi araçta veya bölümde görüldüğünü ekiplere anlat.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Solunum belirtilerini izle.',
          aciklama: 'Duman soluduysan sağlık değerlendirmesi iste. Öksürük, ses kısıklığı, baş dönmesi veya nefes darlığını görevlilere söyle.',
        },
        {
          ikon: 'bandage',
          baslik: 'Yanığı ekiplere göster.',
          aciklama: 'Güvende olduğunda ısı yanığını serin akan suyla soğut. Deriye yapışmış giysiyi çekme. Buz, krem veya yağ kullanma.',
        },
        {
          ikon: 'car',
          baslik: 'Aracı çalıştırmadan izin al.',
          aciklama: 'Araç ısıya veya yakıta maruz kaldıysa uzman kontrolü iste. Motoru denemek için olay yerine dönme.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Bilgileri güvenle kaydet.',
          aciklama: 'Gördüğün pompa numarası, saat ve sızıntı yerini görevlilere aktar. Fotoğraf için güvenlik sınırını geçme.',
        },
      ],
      guvenliIpuclari: ['İzni bekle.', 'Belirtiyi bildir.', 'Aracı kontrol ettir.'],
      kacinilmasiGerekenler: ['Yakıta basma.', 'Motoru deneme.', 'Sınırı geçme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Koku yeniden artarsa',
        aciklama: 'Yeni bir sızıntı veya tutuşma belirtisini uzaktan haber ver. Tehlikeli bölgeye girip yakıtın kaynağını arama. Gerekirse güvenli yerden tekrar 112’yi ara.',
      },
      kaynak: 'Oklahoma Şirketler Komisyonu • PEI • USFA',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'havai-fisek-kazasi',
    kategori: 'insan-kaynakli',
    ad: 'Havai fişek kazası',
    ikon: 'firework',
    oncesi: {
      baslik: 'Gösteri Başlamadan Önce',
      ozet: 'Havai fişekler izleyicilerde de ciddi göz ve yanık yaralanmasına yol açabilir. Profesyonel gösteriyi ayrılmış seyir alanından izle.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Güvenlik sınırını öğren.',
          aciklama: 'Gösteri ekibinin işaretlediği izleyici alanında kal. Daha iyi görüntü için bariyer ötesine veya atış alanına girme.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocukları yakından izle.',
          aciklama: 'Maytaplar da ağır yanıklara yol açabilir. Küçük çocuklara maytap verme. Yerdeki parçaları almamaları gerektiğini öğret.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Acil çıkış ve buluşma yeri seç.',
          aciklama: 'Kalabalıktan uzaklaşabileceğin açık yolu, ilk yardım yerini ve grubunla buluşacağın noktayı belirle.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Dumanın yönünü takip et.',
          aciklama: 'Dumanın yoğunlaştığı bölgeden çık. Solunum hastalığın varsa açık geçişi olan daha uzak bir seyir noktası seç.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Konumunu tarif etmeye hazırlan.',
          aciklama: 'Alan adı, giriş numarası veya caddeyi öğren. Olay hâlinde görevliyi nerede bulacağını önceden gör.',
        },
      ],
      guvenliIpuclari: ['Seyir alanında kal.', 'Çocuğu izle.', 'Çıkışı belirle.'],
      kacinilmasiGerekenler: ['Bariyeri aşma.', 'Maytap verme.', 'Parça toplama.'],
      ozelDurum: {
        ikon: 'cancel',
        baslik: 'Yerde patlamamış bir parça varsa',
        aciklama: 'Gecikmeli tutuşabilir. Dokunmadan çevredekileri uzaklaştır ve gösteri görevlisine bildir. Taşımaya veya yeniden yakmaya çalışma.',
      },
      kaynak: 'CPSC • Amerikan Oftalmoloji Akademisi • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Havai Fişek Yaralanması',
      ozet: 'Önce süren patlamalardan uzaklaş. Göz darbesi, ciddi yanık veya solunum sorunu varsa hemen 112’yi ara.',
      yapilacaklar: [
        {
          ikon: 'bullhorn-outline',
          baslik: 'Bölgeyi güvene al.',
          aciklama: 'Devam eden ateş ve patlama riskinden uzaklaş. Görevlileri uyar. Yanıcı parçaları elinle kaldırmaya çalışma.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Yaralanmayı açıkça bildir.',
          aciklama: 'Giriş numarasını, yaralı sayısını ve göz, yüz ya da elde yaralanma olup olmadığını söyle. Yakında yangın varsa belirt.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Göze parça çarptıysa dokunma.',
          aciklama: 'Gözü ovalama, bastırma veya yıkama. Saplanmış cismi çıkarma ve damla sürme. Görüş iyi olsa bile acil göz değerlendirmesi gerekir.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Derideki ısı yanığını soğut.',
          aciklama: 'Ciltteki ısı yanığını serin akan su altında 20 dakika soğut. Bu adımı göz yaralanmasına uygulama. Buz kullanma.',
        },
        {
          ikon: 'bandage',
          baslik: 'Kanama varsa yardım et.',
          aciklama: 'Güvenliyse el veya koldaki kanamaya temiz bezle bası uygula. Gözün veya saplı cismin üzerine bastırma. 112’nin talimatını izle.',
        },
      ],
      guvenliIpuclari: ['Tehlikeden çık.', '112’yi ara.', 'Cilt yanığını soğut.'],
      kacinilmasiGerekenler: ['Göze basma.', 'Cismi çıkarma.', 'Yanığa buz koyma.'],
      ozelDurum: {
        ikon: 'fire',
        baslik: 'Giysi yanıyorsa',
        aciklama: 'Kişinin koşmasını durdur. Yere yatmasını, yüzünü elleriyle koruyup alevler sönene kadar yuvarlanmasını sağla. Ardından yanığı soğut ve yardım iste.',
      },
      kaynak: 'CPSC • Amerikan Oftalmoloji Akademisi • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Havai Fişek Kazasından Sonra',
      ozet: 'Özellikle gözdeki hasar ilk anda anlaşılmayabilir. Tedaviyi geciktirme ve patlamamış parçaların çevresini boş tut.',
      yapilacaklar: [
        {
          ikon: 'eye-outline',
          baslik: 'Göz muayenesini erteleme.',
          aciklama: 'Göze darbe veya parça geldiyse doğrudan acil değerlendirme al. Kendi aracını sürme. Görmede değişiklik olursa hemen bildir.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Yanığı temiz biçimde koru.',
          aciklama: 'Soğutulmuş cilt yanığını temiz ve yapışmayan örtüyle gevşekçe koru. Kabarcıkları patlatma. Vücudun kalanını sıcak tut.',
        },
        {
          ikon: 'ear-hearing',
          baslik: 'İşitme değişikliğini önemse.',
          aciklama: 'Patlama sonrası ani işitme kaybı, belirgin çınlama veya baş dönmesinde sağlık değerlendirmesi al. Kulak içine cisim sokma.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Tehlikeli kalıntıyı bildir.',
          aciklama: 'Olay yerinde kalan şüpheli parçaların konumunu yetkili ekibe ilet. Çocukları ve hayvanları uzak tut.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Sağlık ekibine süreci aktar.',
          aciklama: 'Darbe veya yanığın saatini, etkilenen bölgeyi ve ne kadar soğutma yapıldığını anlat. Önerilen kontrolleri aksatma.',
        },
      ],
      guvenliIpuclari: ['Kontrole git.', 'Yanığı koru.', 'Parçayı bildir.'],
      kacinilmasiGerekenler: ['Gözü ovalama.', 'Kabarcığı patlatma.', 'Kalıntıya dokunma.'],
      ozelDurum: {
        ikon: 'weather-windy',
        baslik: 'Duman soluduysan',
        aciklama: 'Öksürük, nefes darlığı veya ses kısıklığı sonradan ortaya çıkabilir. Yoğun dumana maruz kaldığını sağlık ekibine söyle. Ciddi nefes darlığında 112’yi ara.',
      },
      kaynak: 'CPSC • Amerikan Oftalmoloji Akademisi • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'kalabalikta-sikisma',
    kategori: 'insan-kaynakli',
    ad: 'Kalabalıkta sıkışma',
    ikon: 'account-group',
    oncesi: {
      baslik: 'Kalabalığa Girmeden Önce',
      ozet: 'Konser, maç ve kutlamalarda dar geçitler hızla dolabilir. Girişten farklı bir çıkış ve buluşma noktası belirle.',
      yapilacaklar: [
        {
          ikon: 'door-open',
          baslik: 'İki farklı çıkış bul.',
          aciklama: 'Girişte acil çıkışları, geniş koridorları ve sağlık noktasını gör. Eşyalarınla geçişi kapatma.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Dışarıda buluşma yeri seç.',
          aciklama: 'Telefon çekmese bile herkesin bulabileceği bir nokta belirle. Kapı önü veya merdiven çıkışında buluşma.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocuklarla plan yap.',
          aciklama: 'Ayrılırsanız hangi görevliye gideceklerini göster. Güvenli şekilde taşıyabilecekleri iletişim bilgisi hazırla.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Ayağına oturan ayakkabı giy.',
          aciklama: 'Bağcıklarını bağla. Takılıp düşmene yol açabilecek sarkan askıları ve büyük eşyaları yanına alma.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Sıkışmanın erken işaretlerini tanı.',
          aciklama: 'Kendi hızını seçemiyorsan veya istemeden başka yöne sürükleniyorsan yoğunluk artmıştır. Açıkken daha seyrek alana geç.',
        },
      ],
      guvenliIpuclari: ['Çıkışları öğren.', 'Dışarıda buluş.', 'Görevliyi tanı.'],
      kacinilmasiGerekenler: ['Kapıda bekleme.', 'Akışı kesme.', 'Bariyere sıkışma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Girişte kuyruk durduysa',
        aciklama: 'Öndekileri itme. Bariyer, duvar veya dar kapıyla kalabalık arasında kalmadan görevlilerin açtığı alternatif girişe yönel.',
      },
      kaynak: 'CDC • HSE • Singapur Sivil Savunma • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Kalabalıkta Sıkıştım',
      ozet: 'Ayakta kalmaya ve göğsünün önünde nefes alacak boşluk bırakmaya çalış. İnsanları iterek ters yöne gitme.',
      yapilacaklar: [
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Kollarını göğsünün önüne al.',
          aciklama: 'Dirseklerini büküp ellerini yukarıda tut. Yanındakileri dirseklemek yerine kendi nefes alanını koru.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Dengeni koru.',
          aciklama: 'Ayaklarını hafif aralayıp yere sağlam bas. Akışla kısa adımlar at. Düşen telefon veya çanta için yere eğilme.',
        },
        {
          ikon: 'arrow-left-right',
          baslik: 'Baskıya karşı koyma.',
          aciklama: 'Kalabalık seni taşıyorsa ters yöne yüklenme. Birden durmadan hareketi takip et ve duvarlardan uzak kalmaya çalış.',
        },
        {
          ikon: 'arrow-top-right',
          baslik: 'Baskı azalınca çapraz ilerle.',
          aciklama: 'Hareket hafiflediğinde boşlukları kullanarak kalabalığın daha seyrek kenarına yönel. Kapalı bir köşeyi seçme.',
        },
        {
          ikon: 'bullhorn-outline',
          baslik: 'Yardıma ihtiyacı olanı bildir.',
          aciklama: 'Birinin düştüğünü görürsen kısa ve net şekilde çevreyi uyar. Güvenli fırsatta görevlilere veya 112’ye konum ver.',
        },
      ],
      guvenliIpuclari: ['Ayakta kal.', 'Göğsünü koru.', 'Boşlukta yana geç.'],
      kacinilmasiGerekenler: ['Eşya için eğilme.', 'Ters yöne zorlama.', 'İnsanları itme.'],
      ozelDurum: {
        ikon: 'shield-outline',
        baslik: 'Yere düşersen',
        aciklama: 'Mümkün olan ilk güvenli anda ayağa kalk. Kalkamıyorsan yanına kıvrıl, dizlerini göğsüne çek ve başınla enseni kollarınla koru.',
      },
      kaynak: 'CDC • HSE • Singapur Sivil Savunma • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Sıkışmadan Kurtulunca',
      ozet: 'Akışın dışında açık bir alana geç. Göğse gelen yoğun baskının etkileri dışarıdan anlaşılmayabilir.',
      yapilacaklar: [
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Acil belirtilerde 112’yi ara.',
          aciklama: 'Nefes darlığı, giderek artan göğüs ağrısı, bayılma veya bilinç değişikliğini bildir. En yakın kapı numarasını söyle.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Sağlık kontrolünden geç.',
          aciklama: 'Göğsün şiddetle sıkıştıysa veya darbe aldıysan sağlık noktasına başvur. Belirtiler artarsa bekleme.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Buluşma yerine geç.',
          aciklama: 'Yanındakileri güvenli noktada say. Eksik kişi varsa son görüldüğü yeri görevliye ilet. Kalabalığa geri dalma.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'Yardım koridorunu açık tut.',
          aciklama: 'Sağlık ve kurtarma ekiplerinin geçeceği yolu boşalt. Düşen veya mahsur kalan kişiler için net yer tarifi ver.',
        },
        {
          ikon: 'brain',
          baslik: 'Baş darbesini takip et.',
          aciklama: 'Uyandırılamama, nöbet veya konuşmada bozulmada 112’yi ara. Düşme sonrası kusma ya da süren baş ağrısında acil değerlendirme al.',
        },
      ],
      guvenliIpuclari: ['Açık alana geç.', 'Grubu say.', 'Yardım yolunu aç.'],
      kacinilmasiGerekenler: ['Kalabalığa geri girme.', 'Ağrıyı küçümseme.', 'Çıkışta toplanma.'],
      ozelDurum: {
        ikon: 'heart-pulse',
        baslik: 'Biri tepkisizse',
        aciklama: 'Ortam güvenliyse normal solunumu kontrol et. 112’yi hoparlöre al. Normal nefes almıyorsa görevlinin yönlendirmesiyle canlandırmaya başla.',
      },
      kaynak: 'CDC • HSE • Singapur Sivil Savunma • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'arac-yangini',
    kategori: 'insan-kaynakli',
    ad: 'Araç yangını',
    ikon: 'car-brake-alert',
    oncesi: {
      baslik: 'Araç Yangınından Önce',
      ozet: 'Yakıt sızıntısı, tekrarlayan sigorta arızası veya aniden yükselen motor sıcaklığı bakım gerektiren işaretlerdir.',
      yapilacaklar: [
        {
          ikon: 'wrench-outline',
          baslik: 'Bakımı geciktirme.',
          aciklama: 'Yakıt ve elektrik sistemini düzenli kontrol ettir. Kablo hasarı veya sürekli atan sigorta varsa nedenini uzman bulsun.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Sızıntıyı önemse.',
          aciklama: 'Keskin yakıt kokusu ya da yakıt sızıntısı varsa aracı çalıştırma. Güvenli bir yere geçerek profesyonel destek iste.',
        },
        {
          ikon: 'speedometer',
          baslik: 'Göstergeleri tanı.',
          aciklama: 'Motor sıcaklığı veya sıvı düzeyi aniden değiştiğinde güvenli yerde dur. Uyarının anlamını kılavuzdan öğren.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Hızlı çıkışı planla.',
          aciklama: 'Çocuk koltuğu kemerlerinin ve kapıların nasıl açıldığını öğren. Elektrikli kapılarda acil açma mekanizmasının yerini bul.',
        },
        {
          ikon: 'car',
          baslik: 'Güvenli park yeri seç.',
          aciklama: 'Sıcak egzozun kuru ot veya kolay tutuşan atıklarla temas edebileceği alanlara park etme. Çıkış için boşluk bırak.',
        },
      ],
      guvenliIpuclari: ['Bakımı yaptır.', 'Sızıntıyı bildir.', 'Çıkışı öğren.'],
      kacinilmasiGerekenler: ['Kabloyla oynama.', 'Arızayı erteleme.', 'Kuru ota park etme.'],
      ozelDurum: {
        ikon: 'battery-charging-outline',
        baslik: 'Elektrikli veya hibrit araçta',
        aciklama: 'Kazadan sonra batarya hasarı dışarıdan görünmeyebilir. Hasarlı yüksek gerilim parçalarına dokunma. Araç türünü yardım ekibine bildir.',
      },
      kaynak: 'USFA • NFPA • NHTSA • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Araçtan Duman Çıkıyor',
      ozet: 'Güvenle dur, motoru kapat ve herkesi araçtan çıkar. Dumanın kaynağını bulmak için kaputu veya bagajı açma.',
      yapilacaklar: [
        {
          ikon: 'car',
          baslik: 'Trafiğin dışına çek.',
          aciklama: 'Sinyal verip güvenli ilk noktada dur. Park frenini çek ve aracı kapat. Daha iyi bir yer ararken durmayı geciktirme.',
        },
        {
          ikon: 'door-open',
          baslik: 'Herkesi hızla çıkar.',
          aciklama: 'Mümkünse trafikten uzak taraftan in. Çocukların ve desteğe ihtiyaç duyanların çıkmasına yardım et. Eşyaları bırak.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'En az 31 metre uzaklaş.',
          aciklama: 'Trafikten ve dumandan uzak, mümkünse bariyerin güvenli tarafında kal. Isı veya duman ulaşıyorsa daha da uzaklaş.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli yerden 112’yi ara.',
          aciklama: 'Yolu, gidiş yönünü ve yakınındaki tabelayı bildir. Araçta kalan biri varsa ilk olarak bunu söyle.',
        },
        {
          ikon: 'cancel',
          baslik: 'Araca geri dönme.',
          aciklama: 'Motor veya bagaj bölümünü açmak yangını büyütebilir. Yangını kendin söndürmeye çalışma. Başkalarını uzak tut.',
        },
      ],
      guvenliIpuclari: ['Motoru kapat.', 'Herkesi çıkar.', '112’yi ara.'],
      kacinilmasiGerekenler: ['Kaputu açma.', 'Bagajı açma.', 'Eşya almaya dönme.'],
      ozelDurum: {
        ikon: 'battery-charging-outline',
        baslik: 'Bataryadan ses veya duman geliyorsa',
        aciklama: 'Elektrikli ya da hibrit araç olduğunu 112’ye söyle. Alttaki bataryaya ve hasarlı kablolara dokunma. Alev kaybolsa bile uzakta kal.',
      },
      kaynak: 'USFA • NFPA • NHTSA • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Araç Yangınından Sonra',
      ozet: 'Alev görünmese de sıcak parçalar, zehirli duman ve hasarlı batarya tehlike oluşturabilir. İtfaiyeden onay bekle.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Herkesi güvenli alanda say.',
          aciklama: 'Yolcuların yerini doğrula. Eksik kişi veya yaralanma varsa ekibe hemen ilet. Araç çevresine kalabalık toplama.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Duman soluduysan yardım al.',
          aciklama: 'Yoğun dumana maruz kaldıysan iyi hissetsen bile sağlık değerlendirmesi iste. Nefes darlığı veya baygınlıkta 112’yi ara.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'Ekibe araç bilgisi ver.',
          aciklama: 'Yakıt türünü, batarya olup olmadığını ve araçtaki tehlikeli yükleri söyle. Yeni duman ya da tıslama fark edersen bildir.',
        },
        {
          ikon: 'truck-outline',
          baslik: 'Aracı yeniden çalıştırma.',
          aciklama: 'Çekme ve güvenli depolama için itfaiye ile yetkili servisin talimatını izle. Hasarlı aracı kendin hareket ettirme.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Bilgileri güvenli yerden kaydet.',
          aciklama: 'Olay saati, konum ve ekip bilgilerini not al. Eşya almak veya hasar fotoğrafı çekmek için kapalı alana girme.',
        },
      ],
      guvenliIpuclari: ['Yolcuları say.', 'Uzman çağır.', 'Dumanı bildir.'],
      kacinilmasiGerekenler: ['Aracı çalıştırma.', 'Kabloya dokunma.', 'Erken yaklaşma.'],
      ozelDurum: {
        ikon: 'battery-charging-outline',
        baslik: 'Yeniden tutuşma riski',
        aciklama: 'Hasarlı yüksek gerilim bataryasında yangın gecikmeli başlayabilir. Çekiciye batarya hasarını söyle. Uzman onayı olmadan kapalı garaja alma.',
      },
      kaynak: 'USFA • NFPA • NHTSA • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'tunelde-yangin',
    kategori: 'insan-kaynakli',
    ad: 'Tünelde yangın',
    ikon: 'tunnel-outline',
    oncesi: {
      baslik: 'Tünele Girmeden Önce',
      ozet: 'Tünelde duman hızla görüşü kapatabilir. Girmeden önce işaretleri, içeride ise acil çıkış yönlerini kontrol et.',
      yapilacaklar: [
        {
          ikon: 'speedometer',
          baslik: 'Aracın durumuna bak.',
          aciklama: 'Yeterli yakıt veya şarj olduğundan emin ol. Araçtan duman çıkıyorsa, arıza veya yangın şüphesi varsa tünele girme.',
        },
        {
          ikon: 'traffic-cone',
          baslik: 'Giriş sinyalini kontrol et.',
          aciklama: 'Kırmızı ışık, kapalı şerit işareti veya bariyer varsa dur. Öndeki aracın hareketini izin olarak kabul etme.',
        },
        {
          ikon: 'car',
          baslik: 'Farları yak ve arayı koru.',
          aciklama: 'Kısa farları aç. Tünelde belirtilen hız ve takip mesafesine uy. Kuyrukta bile öndeki araca tampon tampona yaklaşma.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Anonsları duyabileceğin şekilde ilerle.',
          aciklama: 'Müziğin sesini kıs. Tabelada belirtilen yayın varsa dinle. Değişken mesaj panolarını takip et.',
        },
        {
          ikon: 'door-open',
          baslik: 'Acil çıkışı telefonla karıştırma.',
          aciklama: 'Kaçış kapılarını gösteren işaretleri ve acil telefon noktalarını ayırt et. Telefon girintisi dumana karşı sığınak olmayabilir.',
        },
      ],
      guvenliIpuclari: ['Sinyale bak.', 'Arayı koru.', 'Çıkışları izle.'],
      kacinilmasiGerekenler: ['Kapalı tüpe girme.', 'Dip dibe durma.', 'Anonsu bastırma.'],
      ozelDurum: {
        ikon: 'account-group-outline',
        baslik: 'Yolcularla çıkışı konuş',
        aciklama: 'Bir yetişkin çocukların çıkmasına yardım etsin. Yangında bagaj veya çanta almak için araç çevresinde beklemeyeceğinizi önceden konuşun.',
      },
      kaynak: 'Karayolları Genel Müdürlüğü • ATMB • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Tünelde Yangın Var',
      ozet: 'Dumana veya alevlere doğru sürme. Güvenli çıkışın yoksa dur, aracı terk et ve dumandan uzak acil çıkışa yönel.',
      yapilacaklar: [
        {
          ikon: 'car',
          baslik: 'Açık yolu değerlendir.',
          aciklama: 'Yangın kendi aracındaysa ancak yol açık ve güvenliyse tünelden çık. Önünde duman, engel ya da dur sinyali varsa ilerleme.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Çıkamıyorsan güvenle dur.',
          aciklama: 'Mümkünse sağa yanaş, dörtlüleri yak ve park frenini çek. Motoru kapat. Geri gitme ve U dönüşü yapma.',
        },
        {
          ikon: 'key-outline',
          baslik: 'Aracı bırak ve uzaklaş.',
          aciklama: 'Kontak anahtarıyla eşyaları araçta bırak. Yolcuların çıkmasına yardım et. Yangın ve dumanın ters yönündeki çıkış işaretlerini izle.',
        },
        {
          ikon: 'door-open',
          baslik: 'İşaretli kaçış kapısını kullan.',
          aciklama: 'Dumanın içinden geçmeye çalışma. Acil çıkış kapısı veya yan geçitteki talimatları ve tünel görevlisinin anonslarını izle.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Tünel kontrolüne haber ver.',
          aciklama: 'Güvenli kaçışını geciktirmeden acil telefonu kullan veya 112’yi ara. Tünel adını, yönü ve varsa en yakın numarayı belirt.',
        },
      ],
      guvenliIpuclari: ['Motoru kapat.', 'Çıkışa yönel.', 'Konumu bildir.'],
      kacinilmasiGerekenler: ['Geri gitme.', 'U dönüşü yapma.', 'Dumana doğru sürme.'],
      ozelDurum: {
        ikon: 'cancel',
        baslik: 'Telefonun bulunduğu girintideysen',
        aciklama: 'Acil telefon ve söndürücü bulunan bölüm duman geçirmez olmayabilir. İşaretli kaçış yolunu kullan ve kontrol merkezinin yönlendirmesini dinle.',
      },
      kaynak: 'Karayolları Genel Müdürlüğü • ATMB • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Tünelden Çıktıktan Sonra',
      ozet: 'Kaçış kapısının arkasında başka bir taşıt yolu olabilir. Güvenli bekleme bölümünde kal ve ekibin yönlendirmesini izle.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Korunaklı alanda bekle.',
          aciklama: 'Bağlantı geçidindeki güvenlik çizgilerine uy. Diğer tünel tüpünde trafik durmuş görünse bile taşıt yoluna adım atma.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yolcuları kontrol et.',
          aciklama: 'Eksik kişi varsa araç rengi, plaka ve son görüldüğü yeri görevlilere ilet. Aramak için tehlikeli bölüme dönme.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Duman soluduğunu ekibe söyle.',
          aciklama: 'Öksürük, ses kısıklığı veya baş dönmesini belirt. Duman soluduysan iyi görünsen bile tıbbi değerlendirme iste.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'Müdahale yolunu boş tut.',
          aciklama: 'Tahliye kapısı ve ekip geçişlerini açık bırak. Görevli yönlendirmeden başka bir geçide veya taşıta binmeye çalışma.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Araç için izin bekle.',
          aciklama: 'Tünele dönüş ve aracın alınmasıyla ilgili işletme duyurusunu izle. Trafiğin açılması hasarlı aracı çalıştırma izni sayılmaz.',
        },
      ],
      guvenliIpuclari: ['Güvenli yerde kal.', 'Eksikleri bildir.', 'Sağlık kontrolü iste.'],
      kacinilmasiGerekenler: ['Trafiğe çıkma.', 'Kapıyı tıkama.', 'Araca dönme.'],
      ozelDurum: {
        ikon: 'heart-pulse',
        baslik: 'Belirti sonradan başlarsa',
        aciklama: 'Dumanın etkileri gecikebilir. Nefes almada zorlanma, göğüs ağrısı ya da bilinç değişikliği gelişirse 112’ye tünel yangınını da anlat.',
      },
      kaynak: 'Karayolları Genel Müdürlüğü • ATMB • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'hemzemin-gecitte-mahsur-kalma',
    kategori: 'insan-kaynakli',
    ad: 'Hemzemin geçitte mahsur kalma',
    ikon: 'train-car',
    oncesi: {
      baslik: 'Rayları Geçmeden Önce',
      ozet: 'Tren ağırdır ve kısa mesafede duramaz. Geçide ancak aracın tamamı karşı tarafa sığacaksa gir.',
      yapilacaklar: [
        {
          ikon: 'alert-circle-outline',
          baslik: 'İşarete uy ve kontrol et.',
          aciklama: 'Kontrolsüz geçitte raylardan önce dur. İki yöne bak ve dinle. Tren gelmediğinden emin olmadan geçme.',
        },
        {
          ikon: 'traffic-cone',
          baslik: 'Bariyerin tamamen açılmasını bekle.',
          aciklama: 'Kırmızı ışık yanarken, sesli uyarı sürerken veya bariyer hareket hâlindeyken geçme. Bariyer çevresinden dolaşma.',
        },
        {
          ikon: 'car',
          baslik: 'Çıkış tarafında yer ayır.',
          aciklama: 'Trafik sıkışıksa raylardan önce bekle. Öndeki araç dursa dahi kendi aracının arkası rayların dışında kalabilmeli.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'İkinci hattı unutma.',
          aciklama: 'Bir tren geçince arkasından veya ters yönden başka tren gelebilir. Tüm hatları ve uyarı sistemini tekrar kontrol et.',
        },
        {
          ikon: 'headphones',
          baslik: 'Yayaysan dikkatini geçide ver.',
          aciklama: 'Telefonu kaldır ve kulaklığı çıkar. Sadece yayalara açık geçişleri kullan. Raylar boyunca yürüyerek kestirme yapma.',
        },
      ],
      guvenliIpuclari: ['İki yöne bak.', 'Sinyali kontrol et.', 'Çıkışı kontrol et.'],
      kacinilmasiGerekenler: ['Bariyeri aşma.', 'Rayda bekleme.', 'Kulaklıkla geçme.'],
      ozelDurum: {
        ikon: 'truck-outline',
        baslik: 'Altı alçak veya uzun araçta',
        aciklama: 'Yüksek eğimli geçitlerde aracın altı takılabilir. Zemin ve uzunluk uyarılarını izle. Emin değilsen geçide girmeden alternatif yol seç.',
      },
      kaynak: 'NHTSA • FRA • Karayolları Trafik Kanunu',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Araç Raylarda Kaldı',
      ozet: 'Tren görmesen bile herkesi derhal araçtan çıkar. Motoru yeniden çalıştırmayı denemeden raylardan uzaklaş.',
      yapilacaklar: [
        {
          ikon: 'door-open',
          baslik: 'Önce araçtan çık.',
          aciklama: 'Herkese çıkmasını söyle. Çocukların ve desteğe ihtiyaç duyanların çıkmasına yardım et. Çanta ve diğer eşyaları bırak.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Raydan ve araçtan uzaklaş.',
          aciklama: 'Hattın dışında güvenli bir yere hızla geç. Aracın yakınında, rayların arasında veya komşu hat üzerinde bekleme.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Tren yaklaşıyorsa yana açıl.',
          aciklama: 'Raylardan uzaklaşırken trenin geldiği tarafa doğru çapraz ilerle. Böylece çarpışmada ileri savrulabilecek parçalardan uzaklaşırsın.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli yerden 112’yi ara.',
          aciklama: 'Raylarda araç kaldığını söyle. İlçe, yol, en yakın kavşak ve varsa geçit numarasıyla konumu tarif et.',
        },
        {
          ikon: 'cancel',
          baslik: 'Aracı itmeye geri dönme.',
          aciklama: 'Tren uzak görünse bile geliş süresini doğru tahmin edemeyebilirsin. Kimseyi hattın üzerine işaret vermeye gönderme.',
        },
      ],
      guvenliIpuclari: ['Herkesi çıkar.', 'Hat dışına geç.', '112’yi ara.'],
      kacinilmasiGerekenler: ['Motorla oyalanma.', 'Aracı itme.', 'Ray boyunca koşma.'],
      ozelDurum: {
        ikon: 'map-marker-outline',
        baslik: 'Geçit levhası görünüyorsa',
        aciklama: 'Güvenli mesafeden okunabilen geçit kimliğini ve varsa demiryolu acil iletişim bilgisini kullan. Numarayı bulmak için raya dönme.',
      },
      kaynak: 'NHTSA • FRA • Karayolları Trafik Kanunu',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Geçitten Uzaklaştıktan Sonra',
      ozet: 'Bir trenin durması diğer hatların kapandığını göstermez. Yetkililer güvenli olduğunu bildirene kadar raylardan uzak kal.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Herkesi yeniden say.',
          aciklama: 'Yolculardan biri eksikse en son görüldüğü yeri 112’ye bildir. Aracı kontrol etmek için hatta girme.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Yaralanmayı bildir.',
          aciklama: 'Çarpışma olup olmadığını, yaralı sayısını ve bilincini kaybeden biri varsa durumunu ekiplere anlat.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Sarkan kablolardan uzak dur.',
          aciklama: 'Hasarlı direk, tel veya bunlara temas eden metal parçalara yaklaşma. Enerji kesildiğini kendi başına değerlendirme.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'Geçişi ekiplere bırak.',
          aciklama: 'Yaklaşan insanları rayların dışından uyar. İtfaiye ve ambulans için alan bırak. Bariyeri kendin kaldırmaya çalışma.',
        },
        {
          ikon: 'truck-outline',
          baslik: 'Kurtarmayı yetkililer düzenlesin.',
          aciklama: 'Aracı çekmek için hatta girme. Demiryolu görevlileri güvenli geçişi ve çekme işlemini koordine etsin.',
        },
      ],
      guvenliIpuclari: ['Hat dışında kal.', 'Yaralıyı bildir.', 'Geçişi boş bırak.'],
      kacinilmasiGerekenler: ['Kabloya yaklaşma.', 'Bariyeri kaldırma.', 'Aracı çekme.'],
      ozelDurum: {
        ikon: 'broadcast',
        baslik: 'Uyarı sistemi yeniden açılırsa',
        aciklama: 'Kaza veya araç engeli sürüyorsa ışığın sönmesiyle tehlike bitmez. Güvenli konumdan durumu 112’ye güncelle ve görevlileri bekle.',
      },
      kaynak: 'NHTSA • FRA • Karayolları Trafik Kanunu',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'baraj-yikilmasi',
    kategori: 'insan-kaynakli',
    ad: 'Baraj yıkılması',
    ikon: 'waves-arrow-up',
    oncesi: {
      baslik: 'Baraj Acil Durumundan Önce',
      ozet: 'Barajın aşağısındaki yerleşimlere kısa sürede büyük miktarda su ulaşabilir. Yağmur olmasa da taşkın riski vardır.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Risk alanını öğren.',
          aciklama: 'Ev, okul veya iş yerinin barajdan çıkan suyun izleyebileceği vadide olup olmadığını yerel afet planından kontrol et.',
        },
        {
          ikon: 'image-filter-hdr',
          baslik: 'Yüksek bir nokta belirle.',
          aciklama: 'Dere yatağından ve alçak yollardan uzak, yürüyerek erişilebilecek bir buluşma yeri seç. İkinci yolu da dene.',
        },
        {
          ikon: 'bell-ring-outline',
          baslik: 'Yerel uyarıları tanı.',
          aciklama: 'Sirenin anlamını ve tahliye duyurularını hangi kanaldan alacağını öğren. Telefonda acil uyarıların açık olduğundan emin ol.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Aileyle çıkış tatbikatı yap.',
          aciklama: 'Çocuklara okuldayken görevli talimatına uymalarını söyle. Hareket desteğine ihtiyacı olan kişiler için önceden refakat ayarla.',
        },
        {
          ikon: 'bag-personal-outline',
          baslik: 'Gerekli eşyayı kapıya yakın tut.',
          aciklama: 'Günlük ilaç, su, ışık ve kimlik kopyası hazır olsun. Su yükselmeye başlamışsa çantayı almak için geri dönme.',
        },
      ],
      guvenliIpuclari: ['Haritaya bak.', 'Yüksek yer seç.', 'Sirenleri öğren.'],
      kacinilmasiGerekenler: ['Vadiye yönelme.', 'Tek yola güvenme.', 'Tatbikatı erteleme.'],
      ozelDurum: {
        ikon: 'map-marker-path',
        baslik: 'Kaçış yolun bir köprüden geçiyorsa',
        aciklama: 'Köprü veya alt geçidin önce kapanabileceğini düşün. Aynı yakada daha yüksek bir yere giden ikinci bir yol seç.',
      },
      kaynak: 'AFAD • Tennessee ve Québec acil durum rehberleri',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Baraj Yıkılma Uyarısı Var',
      ozet: 'Riskli vadideysen hemen daha yüksek bir yere çık. Suyu gözünle görmeyi veya ikinci bir uyarıyı bekleme.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Nehir yatağından uzaklaş.',
          aciklama: 'Yerel tahliye rotasını izleyerek vadinin dışına ve yukarıya ilerle. Akarsu boyunca aşağı yönde kaçmaya çalışma.',
        },
        {
          ikon: 'cancel',
          baslik: 'Eşya almak için oyalanma.',
          aciklama: 'Yakınındakileri hareket hâlindeyken uyar. Fotoğraf çekmek, baraja bakmak veya araç almak için geri gitme.',
        },
        {
          ikon: 'car',
          baslik: 'Su kaplı yola girme.',
          aciklama: 'Yol yüzeyi akıntıyla aşınmış olabilir. Araçla veya yaya olarak suyu geçme. Kuru bir başka yoldan yükseğe çık.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Dışarıya çıkış kesildiyse yüksel.',
          aciklama: 'Sağlam binada ulaşılabilen en yüksek güvenli kata çık. Dışarıya kaçış yolu olmayan kapalı çatı arasına sıkışma.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Mahsur kaldıysan 112’yi ara.',
          aciklama: 'Yerini, bulunduğun katı, kişi sayısını ve su düzeyini söyle. Güvenli bir yerden görünür işaret ver.',
        },
      ],
      guvenliIpuclari: ['Hemen yüksel.', 'Kuru yol seç.', 'Talimatı izle.'],
      kacinilmasiGerekenler: ['Suyu izleme.', 'Köprüye koşma.', 'Akıntıya girme.'],
      ozelDurum: {
        ikon: 'waves',
        baslik: 'Yükselen su aracı sardıysa',
        aciklama: 'Araç hızlı akıntıda kaldıysa suya inme. 112’yi ara. İçeri su yükselirse güvenle ulaşabiliyorsan aracın tavanına çıkıp yardım işareti ver.',
      },
      kaynak: 'AFAD • Tennessee ve Québec acil durum rehberleri',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Baraj Taşkınından Sonra',
      ozet: 'İlk su dalgasının geçmesiyle tehlike sona ermeyebilir. Baraj ve yol güvenliği açıklanana kadar yüksek bölgede kal.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Dönüş kararını bekle.',
          aciklama: 'Yeni su boşaltımı veya hasar duyurularını takip et. Yasaklı vadi ve dere yataklarına geri girme.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Açık güzergâhı doğrula.',
          aciklama: 'Köprü yaklaşımında çökme veya kopukluk olabilir. Suyun çekildiği yolu kendin test etme. Açılmış güzergâhı kullan.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Binayı dışarıdan kontrol et.',
          aciklama: 'Temel çevresinde oyulma, eğilmiş duvar veya çökme varsa yaklaşma. Yetkili ekibin incelemesini iste.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Elektrik riskini ayır.',
          aciklama: 'Su basmış panoya, prize veya kopmuş kabloya yaklaşma. Yetkili kişi kontrol etmeden elektrikli aletleri çalıştırma.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Gıda ve suyu koru.',
          aciklama: 'Taşkın suyuyla temas eden açık gıdayı at. Kaynağın güvenli olduğu bildirilene kadar ambalajlı içme suyu kullan.',
        },
      ],
      guvenliIpuclari: ['Yüksekte kal.', 'Yolu doğrula.', 'Su uyarısına bak.'],
      kacinilmasiGerekenler: ['Vadiye erken dönme.', 'Panoya dokunma.', 'Çamura çıplak basma.'],
      ozelDurum: {
        ikon: 'shield-outline',
        baslik: 'Temizliğe izin verildiyse',
        aciklama: 'Çizme ve koruyucu eldiven giy. Açık yaraları kirli sudan koru. Ağır kimyasal koku veya hasarlı tesisat fark edersen uzaklaşıp bildir.',
      },
      kaynak: 'AFAD • Tennessee ve Québec acil durum rehberleri',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'kuyu-ve-depolarda-gaz',
    kategori: 'insan-kaynakli',
    ad: 'Kuyu ve depolarda gaz',
    ikon: 'water-well-outline',
    oncesi: {
      baslik: 'Kuyu ve Depo Çevresinde',
      ozet: 'Kuyuda, sarnıçta veya tankta oksijen azalabilir, zehirli gaz birikebilir. Kokudan veya görünüşten güvenli olduğu anlaşılamaz.',
      yapilacaklar: [
        {
          ikon: 'alert-outline',
          baslik: 'Tehlikeli alanları tanı.',
          aciklama: 'Girişi dar, havası az değişen çukur ve depolarda kısa süreli kontrol bile tehlikelidir. Başını açıklıktan içeri uzatma.',
        },
        {
          ikon: 'lock-outline',
          baslik: 'İzinsiz girişi önle.',
          aciklama: 'Kuyu kapaklarının güvenli olmasını sağla. Açık menhol veya hasarlı korkuluk gördüğünde yaklaşmadan sorumluya bildir.',
        },
        {
          ikon: 'cancel',
          baslik: 'Kendin kontrol için inme.',
          aciklama: 'Düşen eşyayı almak, pompayı düzeltmek veya temizlik yapmak için içeri girme. Bu işleri eğitimli ve yetkili ekibe bırak.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Basit maskeye güvenme.',
          aciklama: 'Toz maskesi oksijen sağlamaz. Alanın havası ve giriş koşulları ancak uygun ölçüm ve uzman değerlendirmesiyle belirlenebilir.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Kurtarma için konumu hazırla.',
          aciklama: 'Kuyunun veya deponun yerini, erişim yolunu ve tesisin acil sorumlusunu öğren. Olayda birinin girişte ekiplere yol göstermesini planla.',
        },
      ],
      guvenliIpuclari: ['Kapağı güvene al.', 'Girişi sınırla.', 'Konumu öğren.'],
      kacinilmasiGerekenler: ['Kuyuya inme.', 'Koklayarak deneme.', 'Maskeye güvenme.'],
      ozelDurum: {
        ikon: 'account-group-outline',
        baslik: 'Bir kişi içeride bayılırsa',
        aciklama: 'Peşinden inenler de saniyeler içinde etkilenebilir. Dışarıda kal, başkalarının yaklaşmasını önle ve 112’den uzman kurtarma ekibi iste.',
      },
      kaynak: 'Çalışma ve Sosyal Güvenlik Bakanlığı • NIOSH',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Kuyuda Biri Bayıldı',
      ozet: 'İçeri girme. Kişiyi kurtarmaya çalışırken sen de gazdan etkilenebilirsin. Temiz havalı güvenli bir yerden 112’yi ara.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Açıklıktan uzaklaş.',
          aciklama: 'Kuyu başına eğilme. Yakındakileri açık havaya yönlendir. Baş dönmesi veya nefes güçlüğü varsa daha da uzaklaş.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Kapalı alanda kurtarma iste.',
          aciklama: 'Kuyu, tank veya sarnıç olduğunu, kaç kişi bulunduğunu ve gaz şüphesini söyle. Açık adresle giriş yolunu tarif et.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Başka birinin inmesini engelle.',
          aciklama: 'Olay yerini güvenli uzaklıktan uyar. İp, merdiven veya bez maskeyle aşağıya inme. Nefesini tutmak koruma sağlamaz.',
        },
        {
          ikon: 'fire',
          baslik: 'Kıvılcım oluşturma.',
          aciklama: 'Yanıcı gaz bulunabilir. Yakında ateş yakma, sigara içme veya elektrikli cihazı açıp kapatma. Telefonu güvenli alandan kullan.',
        },
        {
          ikon: 'alarm-light-outline',
          baslik: 'Ekiplere dışarıdan bilgi ver.',
          aciklama: 'Son temas saatini, içeride yapılan işi ve bilinen maddeyi bildir. Bilmek için içeri yaklaşma veya kabı açma.',
        },
      ],
      guvenliIpuclari: ['Uzakta kal.', '112’yi ara.', 'Girişi boş tut.'],
      kacinilmasiGerekenler: ['İçeri girme.', 'İple sarkma.', 'Ateş yakma.'],
      ozelDurum: {
        ikon: 'volume-high',
        baslik: 'İçerideki kişi ses veriyorsa',
        aciklama: 'Güvenli uzaklıktan yardımın yolda olduğunu söyle. Ses almak için başını kuyuya sokma. Tepkisinde değişiklik olursa ekiplere bildir.',
      },
      kaynak: 'Çalışma ve Sosyal Güvenlik Bakanlığı • NIOSH',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Kuyudan Kurtarma Sonrası',
      ozet: 'Kurtarılan kişiye yalnızca ekipler güvenli bir alana çıkardıktan sonra yaklaş. Gaza maruz kalmış olabilecek herkesi bildir.',
      yapilacaklar: [
        {
          ikon: 'weather-windy',
          baslik: 'Temiz havalı alanda kal.',
          aciklama: 'Bölge güvenli ilan edilmeden kuyu veya depo çevresine dönme. Gazın kaybolduğunu kokusuna bakarak anlayamazsın.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Solunumu kontrol et.',
          aciklama: 'Sağlık ekibi henüz yanında değilse tepkisiz kişinin normal nefesini kontrol et. Solumuyorsa 112 yönlendirmesiyle canlandırmaya başla.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Maruz kalanları ekibe bildir.',
          aciklama: 'Kısa süre içeride kalmış veya açıklığa eğilmiş kişi de etkilenebilir. Baş ağrısı, bulantı, sersemlik ve öksürüğü ekibe anlat.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Süre ve madde bilgisini paylaş.',
          aciklama: 'Giriş ve kurtarılma saatlerini, kişi sayısını ve bilinen malzemeleri aktar. Etiket veya araç almak için tekrar içeri girme.',
        },
        {
          ikon: 'lock-outline',
          baslik: 'Yeniden girişi durdur.',
          aciklama: 'Alan yetkili ekip tarafından incelenene kadar kullanımı durdur. Açıklığın kontrol altına alınmasını tesis sorumlusundan iste.',
        },
      ],
      guvenliIpuclari: ['Temiz havada kal.', 'Ekibe bilgi ver.', 'Belirtiyi izle.'],
      kacinilmasiGerekenler: ['Tekrar girme.', 'Kapağa eğilme.', 'İşi sürdürme.'],
      ozelDurum: {
        ikon: 'phone-in-talk-outline',
        baslik: 'Belirtiler sonradan başlarsa',
        aciklama: 'Yeni nefes darlığı, göğüs ağrısı, bayılma veya bilinç değişikliğinde hemen 112’yi ara. Kuyu ya da depoda gaz şüphesi olduğunu belirt.',
      },
      kaynak: 'Çalışma ve Sosyal Güvenlik Bakanlığı • NIOSH',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'mutfak-yangini',
    kategori: 'insan-kaynakli',
    ad: 'Mutfak yangını',
    ikon: 'stove',
    oncesi: {
      baslik: 'Mutfak Yangınını Önlemek',
      ozet: 'Yağ ısınırken ocağın başında kal. Küçük bir alevin büyümemesi için kapağı ve çıkış yolunu önceden hazır tut.',
      yapilacaklar: [
        {
          ikon: 'pot-steam-outline',
          baslik: 'Uygun kapağı yakına koy.',
          aciklama: 'Tavayı tamamen örtecek metal bir kapak veya metal fırın tepsisi hazırla. Uzanmak için ocağın üzerinden geçmen gerekmesin.',
        },
        {
          ikon: 'fire',
          baslik: 'Yanıcıları ocaktan uzaklaştır.',
          aciklama: 'Kâğıt havlu, perde, ambalaj ve bezleri ısıdan uzak tut. Bol kıyafetlerin kolunu sabitle.',
        },
        {
          ikon: 'timer-outline',
          baslik: 'Pişirmeyi gözetimsiz bırakma.',
          aciklama: 'Kızartma sırasında mutfaktan ayrılma. Ayrılman gerekiyorsa önce ocağı kapat. Fırın için zamanlayıcı kullan.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Tava saplarını içeri çevir.',
          aciklama: 'Saplar başka bir sıcak gözün üstüne gelmesin. Çocukların ve hayvanların ocağın çevresine yaklaşmasını önle.',
        },
        {
          ikon: 'door-open',
          baslik: 'Güvenli çıkış planı yap.',
          aciklama: 'Mutfağın kapısını ve koridoru eşyalardan arındır. Çocuklara alev görürlerse uzaklaşıp bir yetişkine haber vermeyi öğret.',
        },
      ],
      guvenliIpuclari: ['Kapağı yanında tut.', 'Sapı içe çevir.', 'Ocağın başında kal.'],
      kacinilmasiGerekenler: ['Yağı yalnız bırakma.', 'Bezi ocağa asma.', 'Kızgın yağa su katma.'],
      ozelDurum: {
        ikon: 'eye-outline',
        baslik: 'Yağdan duman yükseliyorsa',
        aciklama: 'Alev oluşmadan ısıyı güvenle kes ve tavayı yerinden oynatmadan soğumaya bırak. Kızgın yağın içine su veya ıslak yiyecek koyma.',
      },
      kaynak: 'USFA • Amerikan Kızılhaçı • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Mutfakta Yangın Var',
      ozet: 'Yanan yağa su dökme ve tavayı taşıma. Alev yayılıyorsa hemen dışarı çıkıp güvenli yerden 112’yi ara.',
      yapilacaklar: [
        {
          ikon: 'door-open',
          baslik: 'Çıkışını gözden geçir.',
          aciklama: 'Alev büyüyorsa veya duman artıyorsa müdahale etme. Herkesi uyar, mutfaktan çık ve kapıyı arkandan kapat.',
        },
        {
          ikon: 'pot-steam-outline',
          baslik: 'Alev küçük ve tavanın içindeyse',
          aciklama: 'Yetişkinsen ve güvenliyse metal kapağı yandan kaydırarak tavayı tamamen ört. Alevin üzerinden uzanma.',
        },
        {
          ikon: 'power',
          baslik: 'Güvenliyse ısıyı kes.',
          aciklama: 'Ocağı kapat. Tavayı yerinden oynatma ve tamamen soğuyana kadar kapağı kaldırma. Hava girerse alev yeniden büyüyebilir.',
        },
        {
          ikon: 'radiator',
          baslik: 'Fırın yanıyorsa kapağı kapalı tut.',
          aciklama: 'Güvenle yapabiliyorsan fırını kapat. Duman artar veya alev dışarı taşarsa hemen uzaklaş.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli yerden 112’yi ara.',
          aciklama: 'Adresi, katı, neyin yandığını ve içeride kalan olup olmadığını söyle. İtfaiye izin vermeden geri girme.',
        },
      ],
      guvenliIpuclari: ['Çevreni uyar.', 'Çıkış yolunu koru.', 'Güvenli yerden yardım iste.'],
      kacinilmasiGerekenler: ['Yağa su dökme.', 'Yanan tavayı taşıma.', 'Kapağı erken açma.'],
      ozelDurum: {
        ikon: 'account-outline',
        baslik: 'Çocuk veya gençsen',
        aciklama: 'Tavaya ve düğmelere müdahale etme. Evdekilere seslen, güvenli yoldan çık ve 112’ye haber ver. Alevleri söndürmeye çalışarak zaman kaybetme.',
      },
      kaynak: 'USFA • Amerikan Kızılhaçı • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Mutfak Yangınından Sonra',
      ozet: 'Sıcak yağ yeniden tutuşabilir. Soğumadan tavaya dokunma. Duman soluduysan sağlık ekibinden yardım iste.',
      yapilacaklar: [
        {
          ikon: 'fire',
          baslik: 'Tekrar alevlenme ihtimalini düşün.',
          aciklama: 'Duman veya alev sürüyorsa uzaklaş. Dışarıdan 112’yi ara. Fırının veya kapalı tavanın içine bakmaya çalışma.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Isı yanığını hemen soğut.',
          aciklama: 'Yanığı 20 dakika serin akan su altında tut. Cilde yapışmayan takıları çıkar. Vücudun diğer bölümlerini sıcak tut.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Ciddi yanıklarda bekleme.',
          aciklama: 'Geniş, derin, yüz veya boyun yanığında ya da nefes almakta zorlanıyorsan 112’yi ara. Yanığa krem, yağ veya buz sürme.',
        },
        {
          ikon: 'power-plug-off-outline',
          baslik: 'Hasarlı cihazı yeniden açma.',
          aciklama: 'Ocak, fırın, davlumbaz ve bağlantılarını yetkili servis incelemeden kullanma. Gaz kokusu alırsan dışarı çık.',
        },
        {
          ikon: 'trash-can-outline',
          baslik: 'Kirlenmiş yiyecekleri ayır.',
          aciklama: 'Isıdan, isten veya söndürme maddesinden etkilenmiş gıdaları tüketme. Temizliğe ortam güvenli olduktan sonra başla.',
        },
      ],
      guvenliIpuclari: ['Kişiyi dumandan uzak tut.', 'Temiz suyla soğut.', 'Servis kontrolü iste.'],
      kacinilmasiGerekenler: ['Yanığa buz koyma.', 'Su kabarcığını patlatma.', 'Cihaza yeniden güç verme.'],
      ozelDurum: {
        ikon: 'weather-windy',
        baslik: 'Duman soluduysan',
        aciklama: 'Temiz havada kal ve sağlık değerlendirmesi iste. Öksürük, ses değişikliği veya nefes darlığı sonradan da gelişebilir.',
      },
      kaynak: 'USFA • Amerikan Kızılhaçı • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'patlama',
    kategori: 'insan-kaynakli',
    ad: 'Patlama',
    ikon: 'bomb',
    oncesi: {
      baslik: 'Patlamaya Karşı Hazırlık',
      ozet: 'İş yerinde, okulda ve kalabalık binalarda çıkışları tanımak ani bir olayda zaman kazandırır.',
      yapilacaklar: [
        {
          ikon: 'door-open',
          baslik: 'İki ayrı çıkışı fark et.',
          aciklama: 'Girdiğin kapı kapanabilir. Acil çıkış levhalarını ve merdivenleri bul. Çıkış önlerinde eşya biriktirme.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Açık bir buluşma yeri seç.',
          aciklama: 'Cam cephe ve bina girişlerinden uzakta, ambulansların geçişini engellemeyen bir buluşma noktası belirle.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'İçeride korunabileceğin yeri düşün.',
          aciklama: 'Camdan ve yüksek raflardan uzak, sağlam masa gibi düşen parçalara karşı koruyabilecek noktaları belirle.',
        },
        {
          ikon: 'flashlight',
          baslik: 'Fener ve düdük bulundur.',
          aciklama: 'Karanlıkta alev kullanmadan çevreni görebilmek ve sıkışırsan sesini duyurmak için bunları erişilebilir tut.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Adres tarif etmeye hazırlan.',
          aciklama: 'Bina adı, giriş, kat ve yakın sokak gibi bilgileri öğren. İş yerindeki güvenlik görevlisine nasıl ulaşacağını sor.',
        },
      ],
      guvenliIpuclari: ['İkinci çıkışı öğren.', 'Açık alan belirle.', 'Tatbikata katıl.'],
      kacinilmasiGerekenler: ['Kaçış yolunu kapatma.', 'Şüpheli eşyaya dokunma.', 'Gazı alevle arama.'],
      ozelDurum: {
        ikon: 'package-variant-closed',
        baslik: 'Şüpheli bir eşya fark edersen',
        aciklama: 'Açma, taşıma veya yakından inceleme. Çevreni uyararak uzaklaş. Güvenli noktadan bina görevlisini ve acil tehlikede 112’yi bilgilendir.',
      },
      kaynak: 'Georgia Acil Durum Yönetimi • Texas DSHS • 112',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Patlama Oldu',
      ozet: 'Düşen parçalardan korun. Hareket etmek güvenli olduğunda hasarlı yapıdan ve cam cephelerden uzaklaş.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Başını ve boynunu koru.',
          aciklama: 'Yakındaysa sağlam masa altına gir. Camlardan ve düşebilecek eşyalardan uzak kal. Parçalar düşerken çıkışa koşma.',
        },
        {
          ikon: 'door-open',
          baslik: 'Yol açıksa binadan ayrıl.',
          aciklama: 'Hasarlı alanı güvenli merdivenle terk et. Asansöre binme. Yoğun duman, yangın veya yıkıntı içinden geçme.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Dışarıdaysan cephelerden uzaklaş.',
          aciklama: 'Cam ve yapı parçaları düşebilir. Olay yerine yaklaşma. Açık, korunaklı ve ekiplerin yolunu kapatmayan bir yere geç.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli noktadan 112’yi ara.',
          aciklama: 'Adresi, patlamanın yerini, görünen yangını, hasarlı yapıları ve yaralıları bildir. Nedeni hakkında tahmin yürütme.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Yeni tehlikeleri takip et.',
          aciklama: 'Gaz, yangın, ikinci patlama veya tehlikeli madde uyarısı olabilir. Polis ve itfaiyenin belirlediği sınırın dışında kal.',
        },
      ],
      guvenliIpuclari: ['Başını ört.', 'Güvenli çıkışı kullan.', 'Acil araçlara yol ver.'],
      kacinilmasiGerekenler: ['Cam kenarında durma.', 'Molozu karıştırma.', 'Görüntü için yaklaşma.'],
      ozelDurum: {
        ikon: 'volume-high',
        baslik: 'Yıkıntı içinde sıkıştıysan',
        aciklama: 'Ağzını ve burnunu kumaşla ört. Toz kaldırma. Düdük veya boruya vurarak işaret ver. Konuşamıyorsan 112’ye konumunu ve durumunu SMS ile ilet.',
      },
      kaynak: 'Georgia Acil Durum Yönetimi • Texas DSHS • 112',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Patlamadan Sonra',
      ozet: 'Yaralanmalar ilk anda fark edilmeyebilir. Kendini güvene al ve patlamadan nasıl etkilendiğini sağlık ekibine anlat.',
      yapilacaklar: [
        {
          ikon: 'heart-pulse',
          baslik: 'Acil belirtileri bildir.',
          aciklama: 'Nefes darlığı, göğüs ağrısı, bilinç değişikliği veya yoğun kanamada hemen 112’yi ara. Kendi aracınla yola çıkma.',
        },
        {
          ikon: 'ear-hearing',
          baslik: 'İşitme değişikliğini önemse.',
          aciklama: 'Kulakta ağrı, çınlama, akıntı veya işitme azalması varsa sağlık değerlendirmesi iste. Kulağa bir şey sokma.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'İçeride kalanları ekiplere anlat.',
          aciklama: 'Son gördüğün yeri, katı, odanın yönünü veya duyduğun sesi tarif et. Arama için çökmüş binaya girme.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Toz ve dumandan uzak kal.',
          aciklama: 'Kül veya kalıntıya dokunma. Kimyasal madde uyarısında duyurulan korunma ya da tahliye adımını uygula.',
        },
        {
          ikon: 'lock-outline',
          baslik: 'Olay yerini olduğu gibi bırak.',
          aciklama: 'Şüpheli parça ve çantalara yaklaşma. İnceleme bitip resmî izin verilene kadar binaya veya araca dönme.',
        },
      ],
      guvenliIpuclari: ['Sağlık kontrolü iste.', 'Ekip sınırına uy.', 'Yeni tehlikeyi bildir.'],
      kacinilmasiGerekenler: ['İzinsiz geri girme.', 'Parça toplama.', 'Dumanlı alana girme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Gaz kokusu veya yeni duman varsa',
        aciklama: 'Düğmelere ve fişlere dokunmadan uzaklaş. Güvenli bir yerden 112’ye yeni tehlikeyi ve konumunu bildir. Yangına yaklaşma.',
      },
      kaynak: 'Georgia Acil Durum Yönetimi • Texas DSHS • 112',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'supheli-paket',
    kategori: 'insan-kaynakli',
    ad: 'Şüpheli paket',
    ikon: 'package-variant-closed',
    oncesi: {
      baslik: 'Şüpheli Eşyaya Karşı Hazırlık',
      ozet: 'Sahipsiz bir eşya her zaman tehlikeli olmayabilir. Olağan dışı bir durum gördüğünde incelemeyi görevliye bırak.',
      yapilacaklar: [
        {
          ikon: 'map-marker-outline',
          baslik: 'Görevliye ulaşma yolunu öğren.',
          aciklama: 'Okulda öğretmeni, istasyonda güvenlik noktasını, iş yerinde danışmayı nerede bulacağını önceden öğren.',
        },
        {
          ikon: 'door-open',
          baslik: 'Çıkış seçeneklerini tanı.',
          aciklama: 'Ana giriş kapanırsa kullanabileceğin ikinci çıkışı düşün. Kalabalıkta ayrı düşersen buluşacağın noktayı belirle.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Çevrendeki olağan düzeni fark et.',
          aciklama: 'Bulunduğu yere uymayan veya özellikle saklanmış görünen bir eşya dikkatini çekerse uzaktan bildir.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocuklarla basit bir kural belirle.',
          aciklama: 'Tanımadıkları paket, çanta veya oyuncak benzeri eşyayı almamalarını ve uzaktaki bir yetişkine söylemelerini öğret.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'İhbarda gerekli bilgileri öğren.',
          aciklama: 'Adres, kat, kapı ve yakınındaki sabit işaretler önemlidir. Gördüğün nesneyi tarif etmek için ona yaklaşman gerekmez.',
        },
      ],
      guvenliIpuclari: ['Güvenliği tanı.', 'İkinci çıkışı öğren.', 'Çocuklara kuralı anlat.'],
      kacinilmasiGerekenler: ['Bilinmeyen çantayı açma.', 'Eşyayı sahipsiz bırakma.', 'Kendin inceleme.'],
      ozelDurum: {
        ikon: 'bag-suitcase-outline',
        baslik: 'Kendi çantanı yanında tut',
        aciklama: 'Toplu taşımada veya kalabalık bir yerde eşyalarını gözetimsiz bırakma. Eşyan kaybolursa güvenlik birimine tarifini ver.',
      },
      kaynak: 'ProtectUK • Birleşik Krallık Polisi • 112',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Şüpheli Paket Gördüm',
      ozet: 'Pakete dokunmadan uzaklaş. Yakınındakileri uyar. Telefonunu ancak güvenli bir noktaya ulaştığında kullan.',
      yapilacaklar: [
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Eşyayı olduğu yerde bırak.',
          aciklama: 'Açma, kaldırma, tekmeleme veya yerini değiştirme. Sahibini bulmak için çantanın içine bakma.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Geldiğin güvenli yoldan uzaklaş.',
          aciklama: 'Eşyanın yanından geçmeyen bir yol seç. Camlardan uzaklaş. Mümkünse arana sağlam bir duvar koy.',
        },
        {
          ikon: 'bullhorn-outline',
          baslik: 'Çevrendekileri sakince uyar.',
          aciklama: 'İnsanlara yaklaşmamalarını söyle. Uzakta bulunan görevliyi bilgilendir. Paketin çevresinde toplanma.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli mesafeden 112’yi ara.',
          aciklama: 'Bina veya durak adını, katı, yakınındaki işareti ve nesneyi neden şüpheli bulduğunu söyle. Gördüğün kadarını anlat.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Görevlilerin talimatına uy.',
          aciklama: 'Tahliye yönünü izle. Şeridi aşma, fotoğraf çekmek için dönme. İnsanları paketin yanından geçirecek yönlendirme yapma.',
        },
      ],
      guvenliIpuclari: ['Dokunmadan uzaklaş.', 'Çevreni uyar.', 'Güvenliği bilgilendir.'],
      kacinilmasiGerekenler: ['Paketi açma.', 'Yanında telefon kullanma.', 'İncelemek için dönme.'],
      ozelDurum: {
        ikon: 'cellphone',
        baslik: 'Telefon veya telsiz kullanımı',
        aciklama: 'Şüpheli nesnenin yanında telefonla konuşma veya telsiz kullanma. Önce mesafe koy. Güvenli konumdan haber ver.',
      },
      kaynak: 'ProtectUK • Birleşik Krallık Polisi • 112',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'İhbar Ettikten Sonra',
      ozet: 'Görevliler alanı güvenli ilan edene kadar uzakta bekle. Yeni bir gözlemin varsa yetkililere ilet.',
      yapilacaklar: [
        {
          ikon: 'map-marker-outline',
          baslik: 'Güvenlik sınırını koru.',
          aciklama: 'Emniyet şeridinin gerisinde kal. Çıkışlarda ve ekiplerin geçeceği yolda bekleme. Kalabalık oluşmasına katkıda bulunma.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Gördüklerini sırayla aktar.',
          aciklama: 'Eşyayı ne zaman ve nerede gördüğünü belirt. Başkalarından duyduğun bilgiyi doğrudan gördüğün bilgiden ayır.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yanındakileri kontrol et.',
          aciklama: 'Grubundan ayrılan biri varsa görevliye söyle. Aramak için boşaltılan alana yeniden girme.',
        },
        {
          ikon: 'message-outline',
          baslik: 'Doğrulanmış bilgi paylaş.',
          aciklama: 'Yakınlarına güvende olduğunu bildir. Paketle ilgili söylentileri veya görüntüleri sosyal medyada yayma.',
        },
        {
          ikon: 'door-open',
          baslik: 'Geri dönüş kararını bekle.',
          aciklama: 'Bina veya ulaşım hattı yeniden açıldığında belirtilen kapıyı kullan. Eşyanı almak için izinsiz geçme.',
        },
      ],
      guvenliIpuclari: ['Güvenli alanda bekle.', 'Saati hatırla.', 'Ekipler için yolu aç.'],
      kacinilmasiGerekenler: ['Şeridi aşma.', 'Söylenti yayma.', 'Paketin başında bekleme.'],
      ozelDurum: {
        ikon: 'shield-outline',
        baslik: 'Başka bir şüpheli eşya görürsen',
        aciklama: 'Yaklaşmadan farklı bir yoldan uzaklaş. Yeni konumu yetkililere bildir. İlk ihbarın bu nesneyi de kapsadığını varsayma.',
      },
      kaynak: 'ProtectUK • Birleşik Krallık Polisi • 112',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'silahli-saldiri',
    kategori: 'insan-kaynakli',
    ad: 'Silahlı saldırı',
    ikon: 'shield-alert-outline',
    oncesi: {
      baslik: 'Saldırı Riskine Karşı Hazırlık',
      ozet: 'Kalabalık bir yere girdiğinde çıkışları ve görevli noktalarını fark et. Acil durumda güvenliğini öncelik yap.',
      yapilacaklar: [
        {
          ikon: 'door-open',
          baslik: 'Farklı çıkışları belirle.',
          aciklama: 'Girdiğin kapı kullanılamayabilir. Acil çıkış levhalarını ve ikinci bir çıkış yolunu öğren.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Korunaklı yerleri belirle.',
          aciklama: 'Görünmemek tek başına koruma sağlamaz. Cam ve ince bölmeler yerine sağlam duvarlı, kapısı kapanabilen alanları tanı.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Bir haberleşme planı yap.',
          aciklama: 'Grubun dağılırsa herkesin önce güvenli yere gitmesini kararlaştır. Birbirinizi bulmak için olay yerine dönmeyin.',
        },
        {
          ikon: 'cellphone',
          baslik: 'Telefonunu tanı.',
          aciklama: 'Zil sesini ve titreşimi hızla nasıl kapatacağını öğren. Konuşamadığında 112’ye iletebileceğin adres bilgisini düşün.',
        },
        {
          ikon: 'school-outline',
          baslik: 'Okul ve iş yeri planını öğren.',
          aciklama: 'Güvenlik, öğretmen ve yöneticilerin acil durum talimatlarını öğren. Tahliye ve içeride korunma tatbikatlarına katıl.',
        },
      ],
      guvenliIpuclari: ['İkinci çıkışı bul.', 'Görevli noktasını öğren.', 'Telefon ayarını tanı.'],
      kacinilmasiGerekenler: ['Tehdide yaklaşma.', 'Camı koruma sayma.', 'Riskli alanda buluşma.'],
      ozelDurum: {
        ikon: 'message-text-outline',
        baslik: 'Bir tehdide tanık olursan',
        aciklama: 'Kişiyle yüzleşme veya yakından görüntü almaya çalışma. Güvenli yere geçerek görevliye ve acil tehlikede 112’ye gördüklerini anlat.',
      },
      kaynak: 'ProtectUK • Birleşik Krallık Polisi • 112',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Silahlı Saldırı Var',
      ozet: 'Güvenli bir yol varsa uzaklaş. Kaçamıyorsan saklan, telefonunu sessize al ve güvenli olduğunda 112’ye bildir.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Güvenli yoldan uzaklaş.',
          aciklama: 'Eşyalarını bırak. Tehdide yaklaşmadan çıkabiliyorsan hemen ayrıl. Başkalarını da uyar ancak bekleyerek tehlikede kalma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Kaçamıyorsan korun.',
          aciklama: 'Sağlam bir duvar arkasına geç. Mümkünse kapıyı kilitle veya önünü güvenle kapat. Kapı ve pencerelerden uzaklaş.',
        },
        {
          ikon: 'volume-off',
          baslik: 'Sessiz kal.',
          aciklama: 'Telefonun sesini ve titreşimini kapat. Ekran ışığını gizle. Görüntü çekme ve yerini ele verecek ses çıkarma.',
        },
        {
          ikon: 'phone-outline',
          baslik: 'Güvenli olduğunda 112’ye bildir.',
          aciklama: 'Konumu, ne olduğunu ve gördüğün yaralıları söyle. Konuşmak riskliyse ve güvenle yazabiliyorsan 112’ye SMS gönder.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Polis ulaştığında komutları izle.',
          aciklama: 'Ellerini boş ve görünür tut. Ani hareket yapma. Koşarak polise yaklaşma. Gösterilen yönden uzaklaş.',
        },
      ],
      guvenliIpuclari: ['Güvenli çıkışı seç.', 'Sesi ve titreşimi kapat.', 'Ellerini görünür tut.'],
      kacinilmasiGerekenler: ['Saldırganla yüzleşme.', 'Eşya için oyalanma.', 'Canlı yayın yapma.'],
      ozelDurum: {
        ikon: 'lock-outline',
        baslik: 'Sesler durursa',
        aciklama: 'Sessizlik tehlikenin bittiğini göstermez. Güvenli çıkıştan emin değilsen saklandığın yerden çıkıp durumu araştırma. Yetkililerin talimatını bekle.',
      },
      kaynak: 'ProtectUK • Birleşik Krallık Polisi • 112',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Saldırıdan Sonra',
      ozet: 'Tehlikenin bittiğini yetkililerden doğrula. Kontrollü çıkış yap ve sağlık ekiplerinin yolunu açık bırak.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Polisin yönlendirmesini izle.',
          aciklama: 'Ellerin açık ve görünür olsun. Çanta veya telefon almak için ani hareket yapma. Ekiplerin gösterdiği bölgeye geç.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Yaralıların yerini bildir.',
          aciklama: 'Güvenli konumdan 112’ye konumu ve bildiğin yaralı sayısını ilet. Yaralıya ulaşmak için tehlikeli alana geri girme.',
        },
        {
          ikon: 'medical-bag',
          baslik: 'Güvenliyse ilk yardım iste.',
          aciklama: '112’nin talimatlarını izle. İlk yardım eğitimin varsa güvenli alanda yardım et. Bilinç veya solunum değişimini hemen bildir.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Gözlemlerini görevliye anlat.',
          aciklama: 'Gördüklerini ve olayın saatini aktar. Yerdeki eşya ve kalıntılara dokunma. Olay yerinin görüntülerini paylaşma.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yakınlarınla bağlantı kur.',
          aciklama: 'Güvende olduğunu kısa mesajla bildir. Güvendiğin bir yetişkinle veya yakınla kal. Yaralanman varsa sağlık ekibine başvur.',
        },
      ],
      guvenliIpuclari: ['Komutları dinle.', 'Güvenli yerde kal.', 'Yakınlarına haber ver.'],
      kacinilmasiGerekenler: ['Alana geri dönme.', 'Delillere dokunma.', 'Yaralı görseli yayma.'],
      ozelDurum: {
        ikon: 'handshake-outline',
        baslik: 'Sonraki günlerde zorlanırsan',
        aciklama: 'Korku ve uyku güçlüğü yaşanabilir. Günlük yaşamını etkiliyorsa sağlık kuruluşundan veya okulun psikolojik danışmanından destek iste.',
      },
      kaynak: 'ProtectUK • Birleşik Krallık Polisi • 112',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'bombardiman',
    kategori: 'insan-kaynakli',
    ad: 'Bombardıman',
    ikon: 'tunnel',
    oncesi: {
      baslik: 'Bombardıman Riskine Hazırlık',
      ozet: 'Sivil korunma duyurularını nereden alacağını, yakın sığınağı ve ailenle nasıl haberleşeceğini önceden belirle.',
      yapilacaklar: [
        {
          ikon: 'map-marker-outline',
          baslik: 'Sığınağı ve girişini öğren.',
          aciklama: 'Yetkililerin belirlediği sığınağı bul. Oraya güvenle ulaşamadığında kullanabileceğin korunaklı iç bölümü de belirle.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Camdan uzak bir yer seç.',
          aciklama: 'Sağlam duvarlı, dış cepheden ve camlardan uzak bir iç alan seç. Hasarlı veya su basma tehlikesi olan bölümü kullanma.',
        },
        {
          ikon: 'bag-personal-outline',
          baslik: 'Temel eşyaları bir araya getir.',
          aciklama: 'Su, dayanıklı yiyecek, gerekli ilaçlar, kimlik kopyaları, fener, pil, radyo ve telefon şarj kaynağını hazırla.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Ev halkıyla görev paylaş.',
          aciklama: 'Çocuklara, yaşlılara ve hareket desteği gerekenlere kimin eşlik edeceğini belirle. İletişim bilgilerini kâğıda yaz.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Yerel ikazları öğren.',
          aciklama: 'Siren ve anons sonrası yapılacakları yerel kaynaklardan kontrol et. Tehlike geçti bilgisini hangi resmî kanaldan alacağını öğren.',
        },
      ],
      guvenliIpuclari: ['İç alanı belirle.', 'İlaçlarını hazır tut.', 'Duyuru kanalını öğren.'],
      kacinilmasiGerekenler: ['Cam kenarı seçme.', 'Çıkışı kapatma.', 'Söylentiye göre yola çıkma.'],
      ozelDurum: {
        ikon: 'shoe-print',
        baslik: 'Sığınağa giden yol kapanırsa',
        aciklama: 'Uzaktaki bir sığınağa ulaşmak için açıkta kalma. Binada kullanabileceğin güvenli iç alanı ailece belirle.',
      },
      kaynak: 'ICRC • Sağlık Bakanlığı • UNICEF',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Bombardıman Sırasında',
      ozet: 'Hemen korunaklı yere geç. Pencere ve dış duvarlardan uzaklaş. Başını ve boynunu koru.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Güvenle ulaşabiliyorsan sığınağa gir.',
          aciklama: 'Yakında belirlenmiş güvenli bir sığınak varsa kullan. Patlamalar sürerken uzak bir sığınağa gitmek için açık alana çıkma.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Binadaysan iç bölüme geç.',
          aciklama: 'Sağlam duvarların çevrelediği koridor veya penceresiz bir oda seç. Yere yakın kal, camların karşısında durma.',
        },
        {
          ikon: 'image-filter-hdr',
          baslik: 'Dışarıdaysan korunak ara.',
          aciklama: 'Yakındaki sağlam koruyucu engelden veya güvenli bir zemin çukurundan yararlan. Hasarlı cephelerden ve camlardan uzak dur.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Açıkta kaldıysan yere kapan.',
          aciklama: 'Yere kapan. Başını, enseni ve kulaklarını kollarınla koru. Tehlike sürerken çevreyi izlemek için doğrulma.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Duyuruları dinle.',
          aciklama: 'Kısa bir sessizliği çıkış izni sayma. Sığınağı terk etmek için resmî yönlendirmeyi izle. Yaralanmayı güvenliyse 112’ye bildir.',
        },
      ],
      guvenliIpuclari: ['Camdan uzak dur.', 'Yere yakın kal.', 'Başını ve enseni koru.'],
      kacinilmasiGerekenler: ['Balkona çıkma.', 'Olayı seyretme.', 'Açıkta bekleme.'],
      ozelDurum: {
        ikon: 'fire',
        baslik: 'Sığınakta yangın veya çökme tehlikesi varsa',
        aciklama: 'Doğrudan hayati tehlike olan yerde kalma. Güvenle çıkabiliyorsan en yakın korunaklı bölüme geç. Mahsur kaldıysan konumunu 112’ye ilet.',
      },
      kaynak: 'ICRC • Sağlık Bakanlığı • UNICEF',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Bombardımandan Sonra',
      ozet: 'Yetkililer çıkışa izin verse bile hasarlı yapılar, kopuk hatlar ve patlamamış mühimmat tehlikeli olabilir.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Güvenli yolları doğrula.',
          aciklama: 'Yetkililerin bildirdiği güzergâhları kullan. Kapalı sokakları ve yıkıntı içinden geçen kestirmeleri kullanma.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Yabancı cisimlere dokunma.',
          aciklama: 'Çocukları kalıntılardan uzak tut. Şüpheli nesneyi taşımadan, güvenli yerden konumunu 112’ye bildir.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Yaralıları ve kayıpları bildir.',
          aciklama: 'Kişi sayısını ve son bilinen konumu paylaş. Yaralıya ulaşmak için mayın şüphesi olan yere veya hasarlı yapıya girme.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Evine dönmeden onay bekle.',
          aciklama: 'Bina ayakta görünse de taşıyıcıları zarar görmüş olabilir. Gaz kokusu, eğilen duvar veya sarkan kablo varsa uzaklaş.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Aile üyelerini kontrol et.',
          aciklama: 'Güvenli iletişim kur. Ayrı düştüğün bir çocuğun bilgilerini yetkili ekiplere ver. Kişisel bilgileri herkese açık paylaşma.',
        },
      ],
      guvenliIpuclari: ['İzinli rotayı izle.', 'Çocukları yanında tut.', 'Yeni tehlikeyi bildir.'],
      kacinilmasiGerekenler: ['Molozdan eşya alma.', 'Tanımadığın cismi tutma.', 'Hasarlı binaya girme.'],
      ozelDurum: {
        ikon: 'handshake-outline',
        baslik: 'Çocuklarla konuşurken',
        aciklama: 'Kısa ve doğru bilgi ver. Bir sonraki güvenli adımı anlat. Çocuğu yaşadıklarını ayrıntılı anlatmaya zorlama. Gerekiyorsa uzman desteği iste.',
      },
      kaynak: 'ICRC • Sağlık Bakanlığı • UNICEF',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'patlamamis-muhimmat',
    kategori: 'insan-kaynakli',
    ad: 'Patlamamış mühimmat',
    ikon: 'mine',
    oncesi: {
      baslik: 'Patlayıcı Kalıntılara Karşı Hazırlık',
      ozet: 'Çatışma yaşanmış veya mühimmat bulunmuş alanlarda eski, paslı ya da oyuncak gibi görünen nesneler de tehlikelidir.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Yalnızca açık olduğu doğrulanan yolu seç.',
          aciklama: 'Yerel yetkililerin kapattığı bölgelere girme. Tarlalar, terk edilmiş binalar ve yıkıntılar risk taşıyabilir.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Uyarı işaretlerini tanı.',
          aciklama: 'Levha, sınır şeridi veya tehlike işareti olan alanın dışında kal. Levha bulunmaması zeminin temiz olduğunu göstermez.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocuklarla dokunmama kuralını çalış.',
          aciklama: 'Yabancı nesneyi almadan durmayı, yaklaşanları uyarmayı ve güvenli yerde bir yetişkine haber vermeyi öğret.',
        },
        {
          ikon: 'package-variant-closed',
          baslik: 'Buluntu eşyayı yerinde bırak.',
          aciklama: 'Hurda, kutu veya kopmuş metal parçalarını eve getirme. Ne olduğunu anlamak için açmaya ya da çevirmeye çalışma.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Uzaktan konum vermeyi öğren.',
          aciklama: 'Yol adı ve yakınındaki bina gibi sabit işaretleri kullan. Fotoğraf veya konum almak için şüpheli alana adım atma.',
        },
      ],
      guvenliIpuclari: ['İzinli yolu kullan.', 'İşaretleri dikkate al.', 'Çocukları bilgilendir.'],
      kacinilmasiGerekenler: ['Kestirme kullanma.', 'Hurda toplama.', 'Uyarı şeridini kaldırma.'],
      ozelDurum: {
        ikon: 'shield-outline',
        baslik: 'Eve uzun süre sonra dönüyorsan',
        aciklama: 'Bölgeye dönüş ve bina güvenliği hakkında yetkililerden bilgi al. Sağlam görünen eşyaları bile şüphe varsa oynatma.',
      },
      kaynak: 'UNMAS • UNICEF • Kanada Savunma Bakanlığı',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Patlamamış Mühimmat',
      ozet: 'Dur. Cisme yaklaşma ve dokunma. Mayınlı alanda olabileceğini düşünüyorsan ayaklarını oynatma.',
      yapilacaklar: [
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Cismi olduğu yerde bırak.',
          aciklama: 'Dokunma, itme, üzerine bir şey atma veya taşıma. Eski ve hasarlı görünmesi güvenli olduğu anlamına gelmez.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Zeminden şüphe ediyorsan kıpırdama.',
          aciklama: 'Mayınlı alan ihtimalinde yeni adım atma. Geri yürümeyi veya zemini denemeyi seçme. Uzman yardımını bekle.',
        },
        {
          ikon: 'bullhorn-outline',
          baslik: 'Yaklaşanları uzaktan uyar.',
          aciklama: 'Çocuklara ve çevrendekilere durmalarını söyle. Kimsenin sana doğru koşmamasını ve cisme yaklaşmamasını söyle.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli yerden 112’ye haber verdir.',
          aciklama: 'Güvenli alandaki birinden yardım çağırmasını iste. Konumu ve tehlikeyi tarif et. Cisme yaklaşarak telefon kullanma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Uzman ekip gelene kadar bekle.',
          aciklama: 'Güvenli alandaysan orada kal. Alana işaret koymak, daha iyi görmek ya da görüntü çekmek için yaklaşma.',
        },
      ],
      guvenliIpuclari: ['Dur ve çevreni uyar.', 'Uzakta kal.', 'Uzman yardımını bekle.'],
      kacinilmasiGerekenler: ['Cisme dokunma.', 'Zemini deneme.', 'Yaralıya doğru koşma.'],
      ozelDurum: {
        ikon: 'heart-pulse',
        baslik: 'Yakında yaralı biri varsa',
        aciklama: 'Başka patlayıcılar da bulunabilir. Riskli alana koşma. 112’ye yaralının yerini ve patlayıcı şüphesini söyle. Uzaktan iletişim kur.',
      },
      kaynak: 'UNMAS • UNICEF • Kanada Savunma Bakanlığı',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Mühimmat İhbarından Sonra',
      ozet: 'Bir nesnenin kaldırılması bütün çevrenin güvenli olduğu anlamına gelmez. Yetkililerin açtığı alanlarda kal.',
      yapilacaklar: [
        {
          ikon: 'lock-outline',
          baslik: 'Tehlikeli alanın dışında kal.',
          aciklama: 'İlk nesne kaldırılmış olsa bile güvenlik sınırını geçme. Bölgenin yeniden kullanıma açılmasını bekle.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Konumu ekiplere uzaktan tarif et.',
          aciklama: 'Gördüğün nesnenin hangi işaretin yakınında olduğunu söyle. Yer göstermek için önden yürüyerek alana girme.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Aileni ve komşularını bilgilendir.',
          aciklama: 'Çocuklara hangi yollardan uzak duracaklarını söyle. Merak uyandıracak görüntüler yerine yetkililerin uyarısını paylaş.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Günlük rotanı değiştir.',
          aciklama: 'Okula, tarlaya veya eve giden yol etkilendiyse yalnızca onaylanmış alternatifi kullan. Güvenli yol yoksa geçişi ertele.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Yeni bir nesne görürsen tekrar bildir.',
          aciklama: 'Aynı alanda bulunan başka bir cismi de tehlikeli kabul et. Dur, yaklaşma ve güvenli noktadan yeni ihbar yap.',
        },
      ],
      guvenliIpuclari: ['İzin verilmesini bekle.', 'Yeni rotayı paylaş.', 'Yaklaşanları uyar.'],
      kacinilmasiGerekenler: ['Şeritleri kaldırma.', 'Alana geri girme.', 'Nesneyi karakola götürme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Eşya daha önce eve taşındıysa',
        aciklama: 'Tekrar eline alma veya dışarı taşımaya çalışma. İnsanları güvenli yoldan uzaklaştır. Güvenli mesafeden 112’ye nesnenin yerini bildir.',
      },
      kaynak: 'UNMAS • UNICEF • Kanada Savunma Bakanlığı',
      kontrolEdilecek: true,
    },
  },
];

// insan-kaynakli.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = {
  'bina-yangini': {
    baslik: 'Bina Yangınından Önce',
    ozet: 'Evdeki herkesin alarm sesini tanımasını ve kapıdan çıkamazsa ne yapacağını bilmesini sağla.',
    yapilacaklar: [
      {
        ikon: 'bell-ring-outline',
        baslik: 'Duman alarmlarını kontrol et.',
        aciklama: 'Her katta, uyku alanlarının yakınında ve yatak odalarında alarm bulundur. Test düğmesiyle her ay çalıştığını doğrula.',
      },
      {
        ikon: 'map-outline',
        baslik: 'Her oda için iki çıkış düşün.',
        aciklama: 'Ana yol dumanla kapanırsa kullanabileceğin güvenli ikinci yolu belirle. Yüksek bir pencereden atlamayı planlama.',
      },
      {
        ikon: 'door-open',
        baslik: 'Geçişleri boş bırak.',
        aciklama: 'Kapıların içeriden kolay açıldığını kontrol et. Ortak koridorlara ve merdivenlere bisiklet veya eşya bırakma.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Kimin kime yardım edeceğini belirle.',
        aciklama: 'Küçük çocukları ve desteğe ihtiyaç duyan kişileri hesaba kat. Alarmı duyamayanlar için ışıklı veya titreşimli uyarı araştır.',
      },
      {
        ikon: 'map-marker-outline',
        baslik: 'Dışarıda bir buluşma noktası seç.',
        aciklama: 'Herkesin tanıdığı, binadan uzakta bir yer belirle. Yılda en az iki kez ailece kaçış tatbikatı yap.',
      },
    ],
    guvenliIpuclari: ['Alarm sesini birlikte dinle.', 'Açık adresi öğren.', 'Kaçış planını prova et.'],
    kacinilmasiGerekenler: ['Yangın kapısını açık tutma.', 'Alarmın pilini çıkarma.', 'Merdivene eşya koyma.'],
    ozelDurum: {
      ikon: 'office-building-outline',
      baslik: 'Çok katlı bir binada yaşıyorsan',
      aciklama: 'Binanın yangın ve tahliye planını yönetime sor. En yakın çıkış merdivenini ve ikinci kaçış yolunu gündüz ve akşam kontrol et.',
    },
    kaynak: 'USFA • Amerikan Kızılhaçı • NHS',
    kontrolEdilecek: true,
  },
  'dogal-gaz-kacagi': {
    baslik: 'Doğal Gaz Kaçağından Önce',
    ozet: 'Evdeki herkes gaz kokusunu fark ettiğinde hangi çıkışı kullanacağını ve dışarıdan kimi arayacağını bilsin.',
    yapilacaklar: [
      {
        ikon: 'weather-windy',
        baslik: 'Havalandırma menfezini açık tut.',
        aciklama: 'Soğuk gelse bile menfezi bantlama veya dolapla kapatma. Cihazın hava alması için açıklıkları koru.',
      },
      {
        ikon: 'wrench-outline',
        baslik: 'Bakım için yetkili servis çağır.',
        aciklama: 'Kombi, şofben ve baca bağlantılarını düzenli kontrol ettir. Gaz borusu ve sayaçta kendin değişiklik yapma.',
      },
      {
        ikon: 'gauge',
        baslik: 'Vanaların yerini öğren.',
        aciklama: 'Evdeki yetişkinler sayaç önündeki ana vananın yerini bilsin. Önünü boş tut. Vanaya ulaşmak için risk alma.',
      },
      {
        ikon: 'door-open',
        baslik: 'Güvenli çıkışı önceden belirle.',
        aciklama: 'Gaz kokan alanda düğme, zil ve telefon kullanılmayacağını konuş. Merdiven yolunu kapatacak eşya bırakma.',
      },
      {
        ikon: 'phone-in-talk-outline',
        baslik: 'İki acil numarayı ayırt et.',
        aciklama: 'Doğal gaz kaçağında güvenli yerden 187’yi ara. Yangın, patlama, yaralanma veya can tehlikesinde önce 112’yi ara.',
      },
    ],
    guvenliIpuclari: ['Menfezi açık tut.', 'Bakım tarihini kaydet.', 'Adresi evdekilere öğret.'],
    kacinilmasiGerekenler: ['Boruya müdahale etme.', 'Vanayı zorlayıp çevirme.', 'Kaçağı alevle arama.'],
    ozelDurum: {
      ikon: 'bell-ring-outline',
      baslik: 'Koku ile alarm aynı şeyi göstermez',
      aciklama: 'Şebekedeki doğal gaza koku eklenir. Karbonmonoksit ise kokusuzdur. Alarmın hangi gazı algıladığını cihaz etiketinden kontrol et.',
    },
    kaynak: 'Aksa Doğalgaz • EPDK • 112',
    kontrolEdilecek: true,
  },
  'kimyasal-sizinti': {
    baslik: 'Kimyasal Sızıntıdan Önce',
    ozet: 'Bazı olaylarda bölge boşaltılır, bazılarında binada kalmak daha güvenlidir. Her iki seçeneği önceden planla.',
    yapilacaklar: [
      {
        ikon: 'factory',
        baslik: 'Yakınındaki uyarı sistemini öğren.',
        aciklama: 'Sanayi tesisi ve ana ulaşım yolları yakınındaki ikazların nereden duyurulacağını araştır. Yerel acil durum planına bak.',
      },
      {
        ikon: 'door-closed',
        baslik: 'İçeride korunma yeri seç.',
        aciklama: 'Mümkünse dışarıya az açıklığı olan bir iç oda belirle. Kapı ve pencerelerin kapandığını kontrol et.',
      },
      {
        ikon: 'fan',
        baslik: 'Havalandırmayı nasıl durduracağını öğren.',
        aciklama: 'Dışarıdan hava alan klima, fan ve havalandırma sistemlerinin düğmelerini öğren. Bina yöneticisiyle planı konuş.',
      },
      {
        ikon: 'bag-personal-outline',
        baslik: 'Gerekli malzemeleri hazırla.',
        aciklama: 'Su, radyo, fener, düzenli ilaçlar ve temiz giysi hazırla. Pencere aralıklarını geçici kapatmak için bant ve plastik örtü ayır.',
      },
      {
        ikon: 'map-marker-path',
        baslik: 'Tahliye için ikinci yol belirle.',
        aciklama: 'Bir güzergâh kapalıysa kullanacağın yolu öğren. Çocukların okulunda içeride korunma kararı alınırsa kiminle iletişim kurulacağını sor.',
      },
    ],
    guvenliIpuclari: ['İki seçeneği de planla.', 'Duyuru kanalını öğren.', 'Temiz giysi ayır.'],
    kacinilmasiGerekenler: ['Maddeyi koklama.', 'Katı tahminle seçme.', 'Basit maskeye güvenme.'],
    ozelDurum: {
      ikon: 'shield-outline',
      baslik: 'Her kimyasal aynı davranmaz',
      aciklama: 'Koku almamak temiz hava garantisi değildir. Gazın türünü tahmin ederek kat seçme. Yetkililerin o olay için vereceği kat ve oda talimatını izle.',
    },
    kaynak: 'CDC • Amerikan Kızılhaçı • 112',
    kontrolEdilecek: true,
  },
  'trafik-kazasi': {
    baslik: 'Trafik Kazasına Karşı Hazırlık',
    ozet: 'Her yolculukta kemer tak. Çocuğa uygun koltuğu ve kolayca ulaşabileceğin ilk yardım çantasını hazırla.',
    yapilacaklar: [
      {
        ikon: 'car',
        baslik: 'Herkesin kemerini kontrol et.',
        aciklama: 'Kısa yolculuklarda da arka koltuk dâhil herkes kemer taksın. Çocuklar boy ve ağırlıklarına uygun koltuk kullansın.',
      },
      {
        ikon: 'wrench-outline',
        baslik: 'Aracın kontrolünü yap.',
        aciklama: 'Lastik, far, fren ve silecekleri kontrol et. Gevşek eşyaları kabinde bırakma. Bagajı kaymayacak şekilde sabitle.',
      },
      {
        ikon: 'medical-bag',
        baslik: 'Acil malzemeyi hazır tut.',
        aciklama: 'İlk yardım çantası, reflektör, görünürlük yeleği ve fenerin yerini öğren. Yolcular da bunlara nereden ulaşacağını bilsin.',
      },
      {
        ikon: 'map-marker-path',
        baslik: 'Molaları planla.',
        aciklama: 'Hava ve yol durumuna bak. Uykuluysan sürme. Telefonla uğraşmak yerine güvenli bir yere çek veya yolcudan yardım iste.',
      },
      {
        ikon: 'map-marker-outline',
        baslik: 'Konumunu tarif etmeyi öğren.',
        aciklama: 'Yol adı, gidiş yönü, son çıkış, kilometre levhası ve yakın bir sabit nokta ekiplerin seni bulmasını kolaylaştırır.',
      },
    ],
    guvenliIpuclari: ['Kemerini bağla.', 'Yorgunsan mola ver.', 'Yön ve yol adını öğren.'],
    kacinilmasiGerekenler: ['Telefona bakarak sürme.', 'Çocuğu kucakta taşıma.', 'Ağır eşyayı boşta bırakma.'],
    ozelDurum: {
      ikon: 'account-group-outline',
      baslik: 'Çocuk yolcu varsa',
      aciklama: 'Koltuğu üretici talimatına göre yerleştir. Aktif ön hava yastığının karşısına arkaya dönük çocuk koltuğu koyma. Hareket etmeden bağlantıları kontrol et.',
    },
    kaynak: 'MEB • Türk Kızılay • Sağlık Bakanlığı • NHS',
    kontrolEdilecek: true,
  },
};

export default yeniSenaryolar;
