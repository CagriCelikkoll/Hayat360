// Bu dosya "teknolojik" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = [
  {
    id: 'lityum-iyon-pil-yangini',
    kategori: 'teknolojik',
    ad: 'Lityum iyon pil yangını',
    ikon: 'battery-alert-variant-outline',
    oncesi: {
      baslik: 'Pil Yangınından Önce',
      ozet: 'Telefon, taşınabilir şarj cihazı ve elektrikli bisiklet pilleri hasar gördüğünde veya yanlış şarj edildiğinde aşırı ısınabilir.',
      yapilacaklar: [
        {
          ikon: 'power-plug-outline',
          baslik: 'Uyumlu şarj cihazını kullan.',
          aciklama: 'Üreticinin önerdiği adaptör ve kabloyu seç. Fişin uyması tek başına doğru gerilim ve güvenli şarj anlamına gelmez.',
        },
        {
          ikon: 'battery-charging-outline',
          baslik: 'Sert ve düz yüzeyde şarj et.',
          aciklama: 'Isının dağılması için cihazın üstünü açık bırak. Yatak, koltuk, yastık veya kâğıt yığını üzerinde şarj etme.',
        },
        {
          ikon: 'door-open',
          baslik: 'Çıkış yolunu açık tut.',
          aciklama: 'Elektrikli bisiklet ve scooter’ı giriş kapısı önünde ya da merdiven boşluğunda şarj etme. Yangında tek çıkışı kapatabilir.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Şarjı gözetimsiz bırakma.',
          aciklama: 'Uyanık ve evde olduğun zamanı seç. Sürüşten sonra ısınmış bataryanın soğumasını bekle. Şarj bitince talimata göre ayır.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Anormal belirtileri tanı.',
          aciklama: 'Şişme, çatlak, sızıntı, keskin koku veya olağan dışı ısı varsa kullanmayı bırak. Pili delme veya sıkıştırma.',
        },
      ],
      guvenliIpuclari: ['Uyumlu adaptör seç.', 'Çıkışı açık bırak.', 'Alarmı dene.'],
      kacinilmasiGerekenler: ['Yatakta şarj etme.', 'Pili delme.', 'Hasarlı pili kullanma.'],
      ozelDurum: {
        ikon: 'bell-ring-outline',
        baslik: 'Duman alarmı ve çıkış planı',
        aciklama: 'Duman alarmlarını düzenli dene. Bir çıkışın kapalı olduğu durumda evdekilerin nereden çıkacağını ve nerede buluşacağını birlikte belirle.',
      },
      kaynak: 'Londra İtfaiyesi • Fire and Rescue NSW • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Pilden Duman Çıkıyor',
      ozet: 'Tıslama, duman veya alev varsa hızlıca uzaklaş. Pil aniden alev püskürtebilir ve tehlikeli gazlar çıkarabilir.',
      yapilacaklar: [
        {
          ikon: 'bullhorn-outline',
          baslik: 'Herkesi uyar ve çık.',
          aciklama: 'Cihazı incelemek veya fişini çekmek için yaklaşma. En yakın dumansız çıkışı kullan. Asansöre binme.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Cihazı taşımaya çalışma.',
          aciklama: 'Yanan veya duman çıkaran pili eline alma. Balkona çıkarmak, dışarı atmak veya çantaya koymak için vakit kaybetme.',
        },
        {
          ikon: 'door-closed',
          baslik: 'Güvenliyse kapıyı arkandan kapat.',
          aciklama: 'Çıkışı geciktirmeden yapabiliyorsan odanın kapısını kapat. İçerideki dumanı dışarı atmak için geri girme.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Dışarıdan 112’yi ara.',
          aciklama: 'Adresi, katı ve pilin hangi cihaza ait olduğunu bildir. İçeride birinin kalıp kalmadığını söyle.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Dışarıda uzak dur.',
          aciklama: 'Yangın durmuş görünse bile içeri girme. Çevredekileri dumandan uzak tut ve itfaiyenin geçeceği yolu boş bırak.',
        },
      ],
      guvenliIpuclari: ['Hemen çık.', 'Kapıyı kapat.', '112’ye bildir.'],
      kacinilmasiGerekenler: ['Cihazı taşıma.', 'Dumana girme.', 'Pile müdahale etme.'],
      ozelDurum: {
        ikon: 'office-building-outline',
        baslik: 'Tek çıkışı duman kapattıysa',
        aciklama: 'Dumanın içine girme. Dışarıya açılan penceresi olan güvenli bir odaya geçip kapıyı kapat. 112’ye kat ve odanı bildir. Pencereden görünür ol.',
      },
      kaynak: 'Londra İtfaiyesi • Fire and Rescue NSW • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Pil Yangınından Sonra',
      ozet: 'Soğumuş gibi görünen hasarlı bir pil yeniden tutuşabilir. Ekiplerin izin verdiği mesafede kal.',
      yapilacaklar: [
        {
          ikon: 'alarm-light-outline',
          baslik: 'İtfaiyenin kararını bekle.',
          aciklama: 'Duman kesildi diye odaya girme. Yeniden ısınma, çatırdama veya duman görürsen hemen uzaklaş ve 112’ye haber ver.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Duman soluduğunu bildir.',
          aciklama: 'Duman soluduysan sağlık değerlendirmesi al. Solunum güçlüğü, sersemlik ya da bilinç değişikliğinde acil yardım çağır.',
        },
        {
          ikon: 'cancel',
          baslik: 'Pili tekrar şarj etme.',
          aciklama: 'Cihaz çalışıyor görünse bile deneme yapma. Hasarlı hücreleri ayırmak veya sökmek için muhafazayı açma.',
        },
        {
          ikon: 'trash-can-outline',
          baslik: 'Ev çöpüne atma.',
          aciklama: 'Hasarlı pil için belediyenin tehlikeli atık biriminden veya yetkili servisten teslim yöntemi öğren. Normal geri dönüşüm kutusuna koyma.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Servise olayın seyrini anlat.',
          aciklama: 'Cihaz modeli, kullanılan adaptör, önceki darbe veya su teması gibi bilgileri hatırladığın kadarıyla güvenli yerden paylaş.',
        },
      ],
      guvenliIpuclari: ['Onayı bekle.', 'Hasarı bildir.', 'Teslim yolunu sor.'],
      kacinilmasiGerekenler: ['Yeniden şarj etme.', 'Çöpe atma.', 'Hücreyi sökme.'],
      ozelDurum: {
        ikon: 'truck-outline',
        baslik: 'Pili teslim etmeden önce',
        aciklama: 'Yanmış veya şişmiş pili sıradan bir pil kutusuna bırakma. Kuruma hasarı önceden bildir. Güvenli taşıma ve teslim yöntemini uzman belirlesin.',
      },
      kaynak: 'Londra İtfaiyesi • Fire and Rescue NSW • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'elektrik-carpmasi',
    kategori: 'teknolojik',
    ad: 'Elektrik çarpması',
    ikon: 'power-plug-outline',
    oncesi: {
      baslik: 'Elektrik Kazasından Önce',
      ozet: 'Hasarlı kablo, su ve uygunsuz bağlantılar elektrik çarpmasına yol açabilir. Evin ana şalterinin yerini öğren.',
      yapilacaklar: [
        {
          ikon: 'power-plug-outline',
          baslik: 'Kablo ve fişleri kontrol et.',
          aciklama: 'Açıkta tel, yanık izi veya gevşek bağlantı varsa kullanma. Hasarlı kabloyu bantlayıp kullanmayı sürdürme.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Suyla elektriği ayır.',
          aciklama: 'Elektrikli cihazları lavabo ve küvetten uzak tut. Islak elle prize veya anahtara dokunma. Dışarıda uygun donanım kullan.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Tesisatı uzmana kontrol ettir.',
          aciklama: 'Topraklama ve kaçak akım korumasını yetkili elektrikçiye kontrol ettir. Tekrarlayan sigorta kesintilerinin nedenini araştır.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Ana şalterin yerini öğren.',
          aciklama: 'Güvenli ve kuru bir konumdan elektriğin nasıl kesileceğini öğren. Pano önünü açık tut, içine müdahale etme.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocukları prizlerden koru.',
          aciklama: 'Yaşa uygun priz koruması kullan. Kabloları çekilemeyecek yerde tut. Yere düşmüş enerji hattına yaklaşmamayı öğret.',
        },
      ],
      guvenliIpuclari: ['Şalteri öğren.', 'Kuru elle çalış.', 'Uzman çağır.'],
      kacinilmasiGerekenler: ['Kabloyu yamama.', 'Prizi aşırı yükleme.', 'Panoyu açma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Dışarıda kablo görürsen',
        aciklama: 'Kopmuş bir tel sessiz dururken bile gerilim taşıyabilir. Yakındaki su, tel çit ve araçlar da iletken olabilir. Uzaklaş ve tehlikeyi bildir.',
      },
      kaynak: 'MEB • Healthdirect • MedlinePlus',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Elektrik Çarpıyor',
      ozet: 'Akım kesilene kadar kişiye dokunma. Yüksek gerilim, kopmuş hat veya su varsa yaklaşmadan hemen 112’yi ara.',
      yapilacaklar: [
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Temas etmeden dur.',
          aciklama: 'Kişinin vücudu, giysisi veya temas ettiği cisim üzerinden sana da elektrik geçebilir. Yakındakileri geri çek.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Yalnızca güvenliyse akımı kes.',
          aciklama: 'Evde ana şaltere kuru ve güvenli yerden ulaşabiliyorsan kapat. Islak zemine girme. Pano hasarlıysa yaklaşma.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: '112’ye durumu anlat.',
          aciklama: 'Adresle birlikte elektrik kaynağını, akımın kesilip kesilmediğini ve yaralı sayısını bildir. Bilinmeyen kaynağı tehlikeli kabul et.',
        },
        {
          ikon: 'cancel',
          baslik: 'Yüksek gerilimde ekip bekle.',
          aciklama: 'Kopuk hat, trafo veya hatla temas eden araca yaklaşma. Kişiyi sırık, ip veya başka bir araçla çekmeye çalışma.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Güvenlik sağlanınca solunuma bak.',
          aciklama: 'Tepki vermeyen kişi normal solumuyorsa 112’yi hoparlöre alıp yönlendirmeyle hemen canlandırmaya başla.',
        },
      ],
      guvenliIpuclari: ['Önce kendini koru.', '112’yi ara.', 'Akımı doğrulat.'],
      kacinilmasiGerekenler: ['Kişiyi tutma.', 'Su kullanma.', 'Hatta yaklaşma.'],
      ozelDurum: {
        ikon: 'car',
        baslik: 'Enerji hattı aracın üzerine düştüyse',
        aciklama: 'Yangın gibi daha büyük bir tehlike yoksa araçta kal. Dışarıdakilere uzak durmalarını söyle ve 112’yi ara. Ekip güvenli demeden inme.',
      },
      kaynak: 'MEB • Healthdirect • MedlinePlus',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Elektrik Çarpmasından Sonra',
      ozet: 'Ciltte küçük bir iz olsa bile iç dokular veya kalp etkilenmiş olabilir. İyi hissetsen de gecikmeden tıbbi değerlendirme al.',
      yapilacaklar: [
        {
          ikon: 'heart-pulse',
          baslik: 'Acil belirtileri tanı.',
          aciklama: 'Bilinç kaybı, çarpıntı, göğüs ağrısı, solunum güçlüğü, yanık veya yüksek gerilim teması varsa 112’yi ara.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Tepki ve solunumu izle.',
          aciklama: 'Yaralıyı yalnız bırakma. Yanıtları veya nefesi değişirse 112’ye bildir. Normal nefes almıyorsa talimatla canlandırmaya başla.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Düşme ihtimalini unutma.',
          aciklama: 'Çarpılma sırasında kişi merdivenden düşmüş veya savrulmuş olabilir. Yeni tehlike yoksa boyun ve sırtını oynatma.',
        },
        {
          ikon: 'bandage',
          baslik: 'Yanık bölgesini koru.',
          aciklama: 'Akımın kesildiği doğrulandıktan sonra yanığı temiz, yapışmayan bir örtüyle gevşekçe koru. Krem sürme, kabarcıkları patlatma.',
        },
        {
          ikon: 'wrench-outline',
          baslik: 'Arızalı sistemi kullanma.',
          aciklama: 'Cihazı ve devreyi kapalı tut. Arıza nedeni yetkili elektrikçi tarafından bulunup giderilmeden yeniden enerji verme.',
        },
      ],
      guvenliIpuclari: ['Kontrol yaptır.', 'Solunumu izle.', 'Devreyi kapalı tut.'],
      kacinilmasiGerekenler: ['Yanığı kurcalama.', 'Yaralıyı yürütme.', 'Cihazı deneme.'],
      ozelDurum: {
        ikon: 'clipboard-list-outline',
        baslik: 'Sağlık ekibi geldiğinde',
        aciklama: 'Temasın yaklaşık süresini, bilinen kaynağı, düşme veya bayılma olup olmadığını söyle. Bilgi toplamak için tehlikeli cihaza yaklaşma.',
      },
      kaynak: 'MEB • Healthdirect • MedlinePlus',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'radyasyon',
    kategori: 'teknolojik',
    ad: 'Radyasyon',
    ikon: 'radioactive',
    oncesi: {
      baslik: 'Radyasyon Acil Durumuna Hazırlık',
      ozet: 'Dış ortamda radyoaktif madde yayılmasına karşı yakındaki sağlam binaları ve iç bölümlerini önceden öğren.',
      yapilacaklar: [
        {
          ikon: 'office-building-outline',
          baslik: 'Yakındaki sağlam binaları belirle.',
          aciklama: 'Ev, okul ve iş çevresinde tuğla veya beton binaları bul. Araç ve çadırın yeterli koruma sağlamayacağını bil.',
        },
        {
          ikon: 'layers-outline',
          baslik: 'Binanın iç bölümünü seç.',
          aciklama: 'Güvenli bir bodrum veya dış duvar ve çatıdan uzakta bir iç oda belirle. Pencerelerden uzak oturma alanı oluştur.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Kesintide bilgi almayı planla.',
          aciklama: 'Pil ve radyo hazırla. AFAD ve yerel yönetim duyurularına nasıl ulaşacağını öğren. Ailede herkes aynı kanalı bilsin.',
        },
        {
          ikon: 'package-variant-closed',
          baslik: 'Kapalı ambalajda su ve gıda ayır.',
          aciklama: 'Kapalı şişeler, paketli gıda, düzenli ilaçlar, fener ve şarj kaynağını içeride korunaklı yerde tut.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Temizlenme için malzeme hazırla.',
          aciklama: 'Sabun, şampuan, temiz giysi, havlu ve kapanan poşetleri bir arada tut. Kirli giysi için ayrı bir yer belirle.',
        },
      ],
      guvenliIpuclari: ['Sağlam binayı seç.', 'Kapalı su bulundur.', 'Radyo ve pil ayır.'],
      kacinilmasiGerekenler: ['Tableti kendin alma.', 'Tuzla korunmaya çalışma.', 'Aracı sığınak sayma.'],
      ozelDurum: {
        ikon: 'pill',
        baslik: 'İyot tableti hakkında',
        aciklama: 'Potasyum iyodür yalnızca belirli durumlarda tiroidi radyoaktif iyottan korur. Genel bir koruyucu değildir. Sağlık yetkilileri önermeden kullanma.',
      },
      kaynak: 'AFAD • CDC',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Radyasyon Uyarısı',
      ozet: 'Dışarıya radyoaktif madde yayıldığı duyurulursa hemen sağlam bir binaya gir, içeride kal ve duyuruları izle.',
      yapilacaklar: [
        {
          ikon: 'office-building-outline',
          baslik: 'En yakın sağlam binaya gir.',
          aciklama: 'Uzaktaki evine ulaşmak için açıkta kalma. Araçtaysan güvenle durup yakındaki beton veya tuğla binaya geç.',
        },
        {
          ikon: 'layers-outline',
          baslik: 'Dış duvarlardan ve çatıdan uzaklaş.',
          aciklama: 'Güvenli bir bodrum ya da binanın ortasındaki iç odayı seç. Seninle dış ortam arasında mümkün olduğunca çok duvar olsun.',
        },
        {
          ikon: 'fan',
          baslik: 'Dışarıdan hava girişini azalt.',
          aciklama: 'Kapıları ve pencereleri kapat. Dışarıdan hava alan fan ve havalandırmayı durdur. Evcil hayvanları içeri al.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Dışarıdaysan üst giysini çıkar.',
          aciklama: 'İçeri girince dış katmanı silkelemeden çıkar. Kapalı torbaya koy ve insanlardan uzağa bırak. Açıkta kalan cildini nazikçe yıka.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Yerel talimatı dinle.',
          aciklama: 'Yetkililer tahliye veya farklı bir korunma kararı vermedikçe içeride kal. Yakınlarını almak için dışarı çıkma.',
        },
      ],
      guvenliIpuclari: ['Binaya hemen gir.', 'İç bölüme geç.', 'Resmî uyarıyı izle.'],
      kacinilmasiGerekenler: ['Giysini silkeleme.', 'Cam yanında bekleme.', 'İzinsiz dışarı çıkma.'],
      ozelDurum: {
        ikon: 'school-outline',
        baslik: 'Çocuğun okuldaysa',
        aciklama: 'Okula doğru yola çıkmak seni de tehlikeye sokabilir. Okulun korunma planını uygulamasına izin ver. Teslim noktası duyurulunca belirtilen yolu kullan.',
      },
      kaynak: 'AFAD • CDC',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Radyoaktif Tozla Temas',
      ozet: 'Güvenli binaya girince temizlen. Cildini tahriş etmeden üzerindeki tozu uzaklaştır. Dışarı çıkmak için izin bekle.',
      yapilacaklar: [
        {
          ikon: 'package-variant-closed',
          baslik: 'Dış giysiyi ayrı tut.',
          aciklama: 'Kirli eşyayı sallamadan torbala ve ağzını kapat. İnsanların veya hayvanların dokunamayacağı uzak bir yerde tut.',
        },
        {
          ikon: 'shower-head',
          baslik: 'Ilık suyla nazikçe yıkan.',
          aciklama: 'Sabun ve şampuan kullan. Açık yaraları kapalı tut. Cildi ovalama veya saç kremi kullanma. Sonra temiz giysi giy.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Duş yoksa açık cildi temizle.',
          aciklama: 'Ellerini, yüzünü ve açıkta kalan bölgeleri su ve sabunla yıka. Su yoksa nemli bez kullan. Kullanılmış bezi ayrı torbala.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Yiyecek ve su duyurusunu izle.',
          aciklama: 'Kapalı ambalajları açmadan dışını nemli bezle sil. İçmek için güvenli su kullan. Kaynatmak radyoaktif maddeyi gidermez.',
        },
        {
          ikon: 'broadcast',
          baslik: 'İzin verilene kadar içeride kal.',
          aciklama: 'Temizlenmek dışarıyı güvenli hâle getirmez. Tahliye, sağlık taraması ve atık teslimi için açıklanan noktaları takip et.',
        },
      ],
      guvenliIpuclari: ['Temiz kıyafet giy.', 'Kirli eşyayı ayır.', 'Yaraları koru.'],
      kacinilmasiGerekenler: ['Saç kremi kullanma.', 'Cildini fırçalama.', 'Açık gıdayı tüketme.'],
      ozelDurum: {
        ikon: 'phone-in-talk-outline',
        baslik: 'Acil sağlık sorunu varsa',
        aciklama: '112’yi ara. Bulunduğun binayı, maruziyeti ve yaralanmayı anlat. Hayat kurtarıcı yardımı temizliğin tamamlanmasını bekleyerek geciktirme.',
      },
      kaynak: 'AFAD • CDC',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'siber-saldiri-ve-altyapi-krizi',
    kategori: 'teknolojik',
    ad: 'Siber saldırı ve altyapı krizi',
    ikon: 'server-network-off',
    oncesi: {
      baslik: 'Dijital Kriz Yaşanmadan Önce',
      ozet: 'Siber saldırı veya büyük bir arıza elektriği, interneti ve bankaları aynı anda durdurabilir. En az 72 saat kendine yetecek bir plan yap.',
      yapilacaklar: [
        {
          ikon: 'bag-personal-outline',
          baslik: '72 saatlik çantanı hazırla.',
          aciklama: 'Kişi başına günde yaklaşık 4 litre su, bozulmayan yiyecek, fener ve yedek pil ayır. Düzenli ilaçların en az 3–7 günlük yedeğini bulundur.',
        },
        {
          ikon: 'cash-multiple',
          baslik: 'Evde küçük banknotlar bulundur.',
          aciklama: 'POS cihazları ve ATM’ler çalışmayabilir. Yaklaşık üç günlük yiyecek, yakıt ve ilaç masrafını karşılayacak nakdi güvenli yerde sakla.',
        },
        {
          ikon: 'file-document-outline',
          baslik: 'Belgelerin çıktısını al.',
          aciklama: 'Kimlik, pasaport, tapu, sigorta ve acil telefon numaralarını su geçirmez dosyada sakla. Şifre ve PIN kodunu bu dosyaya yazma.',
        },
        {
          ikon: 'shield-lock-outline',
          baslik: 'Hesaplarını koru ve yedek al.',
          aciklama: 'E-posta, e-Devlet ve bankada güçlü parola ile iki adımlı doğrulama kullan. Önemli dosyalarını harici diske şifreli yedekle.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Aile iletişim planı yap.',
          aciklama: 'Telefon çalışmazsa nerede buluşacağınızı ve şehir dışındaki hangi yakınınız üzerinden haberleşeceğinizi kararlaştırın.',
        },
      ],
      guvenliIpuclari: ['Pilli radyo bulundur.', 'Çevrimdışı harita indir.', 'AFAD Acil uygulamasını kur.'],
      kacinilmasiGerekenler: ['Tek karta güvenme.', 'Aynı parolayı kullanma.', 'Parolanı paylaşma.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Şüpheli mesaj alırsan',
        aciklama: 'Acele ettiren, ödül vadeden veya şifre isteyen mesajlardaki bağlantıya dokunma. Kurumu kendi bildiğin numaradan ara.',
      },
      kaynak: 'Ready.gov • CDC • FoodSafety.gov',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Sistemler Çöktü',
      ozet: 'Panik yapma. Telefonunun pilini koru, yalnızca resmî açıklamalara güven ve cihazlarının güvenlik ayarlarını kapatma.',
      yapilacaklar: [
        {
          ikon: 'message-text-outline',
          baslik: 'Aramak yerine kısa mesaj gönder.',
          aciklama: 'Şebeke yoğunken SMS’in ulaşma ihtimali daha yüksektir. Hiç sinyal yoksa SMS de gitmez. Can tehlikesi varsa 112’yi ara.',
        },
        {
          ikon: 'bullhorn-outline',
          baslik: 'Resmî açıklamaları izle.',
          aciklama: 'AFAD, valilik ve bakanlık duyurularına güven. İnternet yoksa pilli radyo dinle. Sahte yardım kampanyalarına ve söylentilere inanma.',
        },
        {
          ikon: 'shield-lock-outline',
          baslik: 'Güvenlik ayarlarını kapatma.',
          aciklama: 'Bir hizmete bağlanmak için güvenlik duvarını, ekran kilidini veya iki adımlı doğrulamayı devre dışı bırakma.',
        },
        {
          ikon: 'battery-charging-outline',
          baslik: 'Pili ve soğuk gıdayı koru.',
          aciklama: 'Telefonu güç tasarrufuna al. Elektrik yoksa cihazları prizden çek. Buzdolabı kapalıyken yaklaşık 4 saat, dolu dondurucu 48 saat soğuk kalır.',
        },
        {
          ikon: 'molecule-co',
          baslik: 'Karbonmonoksitten korun.',
          aciklama: 'Jeneratör, mangal veya kamp ocağını evde, balkonda ve garajda kullanma. Jeneratörü açık havada, kapı ve pencerelerden en az 6 metre uzakta çalıştır.',
        },
      ],
      guvenliIpuclari: ['Kısa mesaj kullan.', 'Pili koru.', 'Radyo dinle.'],
      kacinilmasiGerekenler: ['112’yi gereksiz arama.', 'Söylenti yayma.', 'Bilinmeyen bağlantıyı açma.'],
      ozelDurum: {
        ikon: 'laptop',
        baslik: 'Kendi cihazın saldırıya uğradıysa',
        aciklama: 'Cihazın internet bağlantısını kes. Seni arayıp düzeltmeyi teklif eden kişilere cihazının kontrolünü verme. Durumu okuluna veya iş yerine bildir.',
      },
      kaynak: 'Ready.gov • CDC • FoodSafety.gov',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Sistemler Geri Geldiğinde',
      ozet: 'Her şey çalışmaya başlasa da hemen eski düzene dönme. Önce hesaplarını, cihazlarını, gıdanı ve ilaçlarını kontrol et.',
      yapilacaklar: [
        {
          ikon: 'lock-outline',
          baslik: 'Parolalarını yenile.',
          aciklama: 'Siber saldırı veya veri sızıntısı olduysa e-posta, banka ve e-Devlet parolalarını güvendiğin bir cihazdan değiştir. Her hesapta farklı parola kullan.',
        },
        {
          ikon: 'credit-card-outline',
          baslik: 'Banka hareketlerini kontrol et.',
          aciklama: 'Hesap ve kart ekstrelerine bak. Sana ait olmayan bir işlem görürsen hemen bankana ve polise bildir.',
        },
        {
          ikon: 'cellphone',
          baslik: 'Cihazlarını güncelle.',
          aciklama: 'Güncellemeleri yalnızca resmî mağaza ve ayarlardan yap. Virüs şüphesi sürüyorsa cihazı sıfırlayıp kriz öncesi yedeğini yükle.',
        },
        {
          ikon: 'snowflake',
          baslik: 'Gıda ve ilaçları ayır.',
          aciklama: 'Kesinti 4 saati aştıysa buzdolabındaki et ve süt gibi gıdaları at. İnsülin gibi soğukta saklanan ilaçları eczacına sormadan kullanma.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Eksiklerini tamamla.',
          aciklama: 'Harcadığın nakdi, suyu, pili ve malzemeyi yerine koy. İşe yaramayan adımları aile planında düzelt.',
        },
      ],
      guvenliIpuclari: ['Ekstreni kontrol et.', 'Yedeğini yenile.', 'Pilleri doldur.'],
      kacinilmasiGerekenler: ['Eski parolaya dönme.', 'Gıdayı tatma.', 'İlacı kendin kesme.'],
      ozelDurum: {
        ikon: 'phone-outline',
        baslik: 'Seni arayıp bilgi isteyen olursa',
        aciklama: 'Kriz sonrasında dolandırıcılar banka veya polis gibi davranabilir. Şifre ve onay kodunu kimseye söyleme. Kapatıp kurumu kendin ara.',
      },
      kaynak: 'Ready.gov • CDC • FoodSafety.gov',
      kontrolEdilecek: true,
    },
  },
];

// teknolojik.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = {
  'elektrik-kesintisi': {
    baslik: 'Elektrik Kesilmeden Önce',
    ozet: 'Uzun kesintiler aydınlatma, ısıtma, haberleşme ve tıbbi cihazları aynı anda etkileyebilir. Önce hayati ihtiyaçları planla.',
    yapilacaklar: [
      {
        ikon: 'heart-pulse',
        baslik: 'Tıbbi cihaz için yedek plan yap.',
        aciklama: 'Cihazın pil süresini ve yedek güç seçeneğini sağlık ekibiyle öğren. Güç biterse gidebileceğin bir merkez belirle.',
      },
      {
        ikon: 'flashlight',
        baslik: 'Her odada güvenli ışık bulundur.',
        aciklama: 'Pilli fener ve yedek pil ayır. Gece yürünecek yolu boş tut. Yangın riskini azaltmak için mum yerine fener kullan.',
      },
      {
        ikon: 'battery-charging-outline',
        baslik: 'Telefonu ve yedek pili şarj et.',
        aciklama: 'Önemli numaraları kâğıda yaz. Haberleri almak için pilli radyo veya başka bir yedek iletişim aracı hazırla.',
      },
      {
        ikon: 'thermometer',
        baslik: 'Soğuk saklananları planla.',
        aciklama: 'Buzdolabı ve dondurucu için termometre bulundur. Soğukta saklanan ilaçların kesintide nasıl korunacağını eczacıya sor.',
      },
      {
        ikon: 'home-outline',
        baslik: 'Isınma ve serinleme yeri seç.',
        aciklama: 'Aşırı sıcak veya soğukta geçebileceğin güvenli bir bina belirle. Hareket desteği gereken kişilerle ulaşımı planla.',
      },
    ],
    guvenliIpuclari: ['Pilleri doldur.', 'İlaç planı yap.', 'Fener hazırla.'],
    kacinilmasiGerekenler: ['Muma bel bağlama.', 'Çıkışı kapatma.', 'Garajda jeneratör açma.'],
    ozelDurum: {
      ikon: 'power-plug-outline',
      baslik: 'Jeneratör kullanıyorsan',
      aciklama: 'Cihazın yalnızca açık havada, kapı, pencere ve havalandırma girişlerinden en az 6,1 metre uzakta çalışacağı yer seç. Ev tesisatına bağlantıyı uzmana bırak.',
    },
    kaynak: 'FEMA • CDC • FoodSafety.gov',
    kontrolEdilecek: true,
  },
  'kopmus-elektrik-hatti': {
    baslik: 'Enerji Hatlarının Yakınında',
    ozet: 'Fırtına, deprem veya araç çarpması hattı yere indirebilir. Elektrik zemine, suya ve çevredeki metal nesnelere yayılabilir.',
    yapilacaklar: [
      {
        ikon: 'flash-outline',
        baslik: 'Havai hatların yerini bil.',
        aciklama: 'Ev, balkon, çatı ve bahçe yakınındaki kabloları fark et. Uzun merdiven veya metal araçları hatlara yaklaştırma.',
      },
      {
        ikon: 'pine-tree',
        baslik: 'Ağaç bakımını planla.',
        aciklama: 'Tellere değen dalları kendin kesme. Hasarlı direk veya ağaçla temas eden hat için elektrik dağıtım şirketine bildirim yap.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Çocuklara uzak durmayı öğret.',
        aciklama: 'Uçurtma veya top kabloya takılırsa almaya çalışmamalarını söyle. Kopmuş tel gören çocuğun bir yetişkine haber vermesini iste.',
      },
      {
        ikon: 'weather-lightning',
        baslik: 'Fırtına sonrasını düşün.',
        aciklama: 'Karanlıkta sarkan kabloyu fark etmek zor olabilir. Su birikintilerinden ve hasarlı direklerin yanından geçmeyecek yol seç.',
      },
      {
        ikon: 'phone-in-talk-outline',
        baslik: 'İhbar bilgilerini hazırla.',
        aciklama: 'Elektrik dağıtım şirketinin arıza numarasını kaydet. Düşmüş hat can güvenliğini tehdit ediyorsa güvenli yerden 112’yi ara.',
      },
    ],
    guvenliIpuclari: ['Hatları fark et.', 'Uzak rota seç.', 'Numarayı kaydet.'],
    kacinilmasiGerekenler: ['Dal kesme.', 'Tele eşya uzatma.', 'Kesintiye güvenme.'],
    ozelDurum: {
      ikon: 'cancel',
      baslik: 'Kesinti varsa bile',
      aciklama: 'Evlere elektrik gelmiyor olması yerdeki telin enerjisiz olduğunu kanıtlamaz. Hasarlı hattın gerilimini ölçmek için kendin yaklaşma.',
    },
    kaynak: 'CDC • Electrical Safety Foundation • MEB',
    kontrolEdilecek: true,
  },
  'iletisim-kesintisi': {
    baslik: 'Bağlantı Kesilmeden Önce',
    ozet: 'Afette şebeke yoğunlaşabilir veya tamamen kesilebilir. Ailenle telefon kullanamadığında da işleyecek bir buluşma planı kur.',
    yapilacaklar: [
      {
        ikon: 'account-group-outline',
        baslik: 'Bölge dışında bir kişi belirle.',
        aciklama: 'Ailenin farklı üyeleri aynı kişiye kısa durum bilgisi iletsin. Herkes bu kişinin adını ve telefon numarasını bilsin.',
      },
      {
        ikon: 'map-marker-outline',
        baslik: 'İki buluşma yeri seç.',
        aciklama: 'Biri evin yakınında güvenli bir açık alan, diğeri mahalleye ulaşılamazsa kullanılacak bir yer olsun. Afet türüne göre güvenliği kontrol et.',
      },
      {
        ikon: 'notebook-edit-outline',
        baslik: 'Numaraları kâğıda yaz.',
        aciklama: 'Yakınların, okul ve bakım verenlerin telefonlarını yaz. Adres ve acil sağlık bilgilerini içeren küçük kartı güvenle taşı.',
      },
      {
        ikon: 'battery-charging-outline',
        baslik: 'İletişim araçlarını hazırla.',
        aciklama: 'Yedek pili şarj et. Şarj kablosu, pilli radyo ve yedek pil ayır. Çevrimdışı haritayı indir ve bağlantısız açmayı dene.',
      },
      {
        ikon: 'message-text-outline',
        baslik: 'Kısa mesaj taslağı oluştur.',
        aciklama: 'Ailene ileteceğin mesajda ad, durum, yer ve sonraki haberleşme planın olsun. Acil numaralara deneme mesajı gönderme.',
      },
    ],
    guvenliIpuclari: ['Numaraları yaz.', 'İki yer seç.', 'Yedek pili doldur.'],
    kacinilmasiGerekenler: ['Buluşmayı şansa bırakma.', 'Sadece internete güvenme.', '112’yi deneme.'],
    ozelDurum: {
      ikon: 'school-outline',
      baslik: 'Çocuk okuldayken',
      aciklama: 'Okulun tahliye ve veliye teslim düzenini önceden öğren. Telefon çalışmadığında çocuğu kimin alacağını ve diğerlerinin nerede bekleyeceğini kararlaştır.',
    },
    kaynak: 'AFAD • 112 Acil Çağrı Merkezi • FEMA',
    kontrolEdilecek: true,
  },
  'karbonmonoksit-suphesi': {
    baslik: 'Karbonmonoksit Zehirlenmesini Önle',
    ozet: 'Karbonmonoksit renksiz ve kokusuzdur. Yakıt yakan cihazların bakımı ve çalışan bir CO alarmı hayat kurtarabilir.',
    yapilacaklar: [
      {
        ikon: 'bell-ring-outline',
        baslik: 'Karbonmonoksit alarmı kur.',
        aciklama: 'Her katta ve uyuma alanlarının yakınında üreticinin önerdiği yerlere CO alarmı tak. Pil yedeği olan model seç.',
      },
      {
        ikon: 'calendar-check-outline',
        baslik: 'Alarmı düzenli test et.',
        aciklama: 'Kullanım kılavuzuna göre alarmı dene. Pil uyarısının ve tehlike alarmının nasıl duyulduğunu öğren. Değişim tarihini kaydet.',
      },
      {
        ikon: 'wrench-outline',
        baslik: 'Bacaları ve cihazları kontrol ettir.',
        aciklama: 'Soba, kombi, şofben ve bacaların bakımını yetkili kişilere yaptır. Havalandırma açıklıklarını kapatma.',
      },
      {
        ikon: 'power-plug-outline',
        baslik: 'Jeneratörü yalnızca dışarıda çalıştır.',
        aciklama: 'Kapı, pencere ve menfezlerden 6 metreden daha uzağa yerleştir. Egzozu binadan uzak yöne çevir. Garajda çalıştırma.',
      },
      {
        ikon: 'car',
        baslik: 'Kapalı yerde motor çalıştırma.',
        aciklama: 'Eve bağlı garajın kapısı açık olsa bile içeride motoru çalıştırma. Mangal veya kamp ocağını içeri taşıma.',
      },
    ],
    guvenliIpuclari: ['CO alarmını test et.', 'Baca bakımını yaptır.', 'Çıkış yolunu açık tut.'],
    kacinilmasiGerekenler: ['Fırınla evi ısıtma.', 'Menfezi kapatma.', 'Garajda motor çalıştırma.'],
    ozelDurum: {
      ikon: 'home-outline',
      baslik: 'Duman alarmı yeterli mi?',
      aciklama: 'Yalnızca duman algılayan bir cihaz karbonmonoksiti haber vermez. Cihazın üzerinde CO algılama özelliğinin açıkça yazdığını doğrula.',
    },
    kaynak: 'CDC • ABD Tüketici Ürün Güvenliği Komisyonu • NHS',
    kontrolEdilecek: true,
  },
};

export default yeniSenaryolar;
