// Bu dosya "saglik" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = [
  {
    id: 'hipotermi',
    kategori: 'saglik',
    ad: 'Hipotermi',
    ikon: 'snowflake-alert',
    oncesi: {
      baslik: 'Vücut Isısı Düşmeden Önce',
      ozet: 'Hipotermi vücudun tehlikeli ölçüde soğumasıdır. Yağmur, rüzgâr ve ıslak giysiler donma noktası üstünde de risk yaratır.',
      yapilacaklar: [
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Birkaç kat giyin.',
          aciklama: 'Terini uzaklaştıran bir iç kat, sıcak tutan bir orta kat ve rüzgârla yağışa karşı dış kat kullan. Başını ve ellerini ört.',
        },
        {
          ikon: 'bag-personal-outline',
          baslik: 'Yedeklerini kuru tut.',
          aciklama: 'Çorap, iç kat ve örtüyü su geçirmez bir torbada taşı. Islak giysiyle uzun süre beklemeyi önle.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Isınabileceğin yeri önceden seç.',
          aciklama: 'Yürüyüşte geri dönüş saatini ve en yakın korunaklı noktayı belirle. Hava kötüleşirse rotayı kısalt.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Birbirinizin davranışını izleyin.',
          aciklama: 'Sık eşya düşürme, yavaş konuşma, tökezleme ve karar vermede zorlanma üşümenin ilerlediğini gösterebilir.',
        },
        {
          ikon: 'bowl-mix-outline',
          baslik: 'Enerji ve sıvı ihtiyacını planla.',
          aciklama: 'Uzun süre soğukta kalacaksan yeterli yiyecek ve içecek bulundur. Isınma amacıyla alkol kullanma.',
        },
      ],
      guvenliIpuclari: ['Kat kat giyin.', 'Kuru yedek taşı.', 'Yakınlarını kontrol et.'],
      kacinilmasiGerekenler: ['Terli giysiyle kalma.', 'Alkolle ısınma.', 'Dönüşü geciktirme.'],
      ozelDurum: {
        ikon: 'home-outline',
        baslik: 'Ev ısıtılamıyorsa',
        aciklama: 'Bebekler ve ileri yaştakileri sık kontrol et. Güvenli bir ısınma yerine geçmeyi planla. Kapalı alanda mangal veya jeneratör kullanma.',
      },
      kaynak: 'CDC • NHS • Britanya Kızılhaçı',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Hipotermiden Şüpheleniyorum',
      ozet: 'Şiddetli titreme, dalgınlık ve bozuk konuşma acil uyarıdır. 112’yi ara, kişiyi nazikçe soğuktan koru.',
      yapilacaklar: [
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Yardım isterken yeri tarif et.',
          aciklama: 'Açık adresi veya koordinatı bildir. Ne kadar süredir soğukta kaldığını, ıslak olup olmadığını ve bilinç durumunu söyle.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Rüzgâr ve zeminden ayır.',
          aciklama: 'Kişiyi dikkatle korunaklı yere al. Altına kuru örtü veya mat koy. Gereksiz hareket ettirme ve yürütme.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Islak giysiyi güvenle değiştir.',
          aciklama: 'Korunaklı yerde ıslak giysileri nazikçe çıkar. Kuru katlarla gövdeyi, başı ve boynu ört. Yüzünü açık bırak.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Tepki ve solunumu izle.',
          aciklama: 'Tepki vermiyor ve normal solumuyorsa 112’yi hoparlöre al. Görevlinin yönlendirmesiyle canlandırmaya başla.',
        },
        {
          ikon: 'thermometer',
          baslik: 'Doğrudan ısı uygulama.',
          aciklama: 'Sıcak banyo, ısı lambası veya sıcak su torbası kullanma. Kol ve bacakları ovalama. Yavaşça ısı kaybını azalt.',
        },
      ],
      guvenliIpuclari: ['112’yi ara.', 'Yerden yalıt.', 'Gövdeyi ört.'],
      kacinilmasiGerekenler: ['Ovalama.', 'Sıcak duşa sokma.', 'Yalnız bırakma.'],
      ozelDurum: {
        ikon: 'cup-water',
        baslik: 'İçecek ne zaman verilebilir?',
        aciklama: 'Yalnızca tamamen uyanık ve rahat yutabiliyorsa ılık, alkolsüz içecek verilebilir. Dalgınsa veya yutmakta zorlanıyorsa ağızdan hiçbir şey verme.',
      },
      kaynak: 'CDC • NHS • Britanya Kızılhaçı',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Hipotermi Müdahalesinden Sonra',
      ozet: 'Örtü altında daha iyi görünmek tehlikenin geçtiğini göstermez. Sağlık ekibi gelene kadar yanında kal.',
      yapilacaklar: [
        {
          ikon: 'message-outline',
          baslik: 'Kısa sorularla yanıtlarını kontrol et.',
          aciklama: 'Adını veya bulunduğunuz yeri sor. Sözleri karışırsa, gözlerini açamazsa ya da yanıtları yavaşlarsa 112’ye bildir.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Solunumdaki değişikliği fark et.',
          aciklama: 'Solunum yavaşlayabilir. Bilinci kapanırsa hemen 112’nin yönlendirmesini izle. Normal nefes almıyorsa vakit kaybetme.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Yeniden soğumayı önle.',
          aciklama: 'Örtülerin kuru kalmasına dikkat et. Nakil sırasında başını ve gövdesini koru. Kişiyi gereksiz yere ayağa kaldırma.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Ekibe zaman çizelgesini anlat.',
          aciklama: 'Soğuğa maruz kalma süresini, ıslak giysilerin ne zaman değiştiğini ve bilinçteki değişiklikleri sağlık ekibine aktar.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Sağlık değerlendirmesini tamamla.',
          aciklama: 'Belirtiler hafiflese bile yardım talebini kendi başına iptal etme. Soğuk ortama dönüş için sağlık ekibinin önerisini izle.',
        },
      ],
      guvenliIpuclari: ['Yanında kal.', 'Kuru tut.', 'Değişikliği bildir.'],
      kacinilmasiGerekenler: ['Yürütme.', 'Alkol verme.', 'Yardımı iptal etme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Titreme aniden durursa',
        aciklama: 'Kişi hâlâ çok soğuk ve dalgınsa bu ağır soğuma belirtisi olabilir. Solunumunu ve tepkisini hemen kontrol edip durumu 112’ye bildir.',
      },
      kaynak: 'CDC • NHS • Britanya Kızılhaçı',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'soguk-isirmasi',
    kategori: 'saglik',
    ad: 'Soğuk ısırması',
    ikon: 'snowflake',
    oncesi: {
      baslik: 'Soğuk Isırmasından Önce',
      ozet: 'Parmak, kulak, burun ve yanak gibi uç bölgeler soğukta donabilir. Hissizlik başlayınca hasarı fark etmek zorlaşır.',
      yapilacaklar: [
        {
          ikon: 'weather-snowy',
          baslik: 'Hissedilen sıcaklığı kontrol et.',
          aciklama: 'Rüzgâr açıkta kalan deriyi hızla soğutur. Soğuk uyarısında açık hava süresini kısaltıp sıcak mola yerleri seç.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Elleri ve yüzü kapat.',
          aciklama: 'Isıyı tutan eldiven, kulakları örten şapka ve yüz koruması kullan. Açıkta kalan bölgeleri ara sıra kontrol et.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Ayağını sıkıştırma.',
          aciklama: 'Parmaklarını oynatabileceğin, su geçirmeyen bot seç. Çok kalın çorapla ayakkabıyı daraltma. Islak çorabı değiştir.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Renk ve his değişikliğini izle.',
          aciklama: 'Yanındaki kişinin burnu, yanağı ve kulaklarında soluklaşma fark edersen haber ver. Uyuşan bölgeyi kişi kendi hissetmeyebilir.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Isınma molasını geciktirme.',
          aciklama: 'Batma, ağrı veya kızarıklık başlarsa deriyi örtüp korunaklı yere geç. Uyuşana kadar dışarıda kalma.',
        },
      ],
      guvenliIpuclari: ['Uç bölgeleri ört.', 'Kuru çorap taşı.', 'Mola planla.'],
      kacinilmasiGerekenler: ['Dar bot giyme.', 'Islak eldivenle kalma.', 'Uyuşmayı bekleme.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Ağrı birden kesildiyse',
        aciklama: 'Soğukta ağrının hissizliğe dönüşmesi iyileşme işareti değildir. Beyazımsı, sert veya mumsu görünümlü deride donma hasarından şüphelen.',
      },
      kaynak: 'CDC • NHS • Mayo Clinic',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Parmaklarım Uyuştu ve Soldu',
      ozet: 'Donma hasarı şüphesinde soğuktan uzaklaş. Bölgeyi ovalamadan koru ve gecikmeden tıbbi yardım al.',
      yapilacaklar: [
        {
          ikon: 'heart-pulse',
          baslik: 'Önce genel duruma bak.',
          aciklama: 'Kafa karışıklığı, yavaş konuşma veya belirgin uyku hâli varsa hipotermi de olabilir. 112’yi ara ve önce gövdeyi koru.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Ilık ve korunaklı yere geç.',
          aciklama: 'Islak giysileri çıkar. Kolayca çıkıyorsa şişme başlamadan yüzük, saat ve sıkı takıları ayır. Deriyi zorlayarak çekme.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Bölgeyi baskıdan koru.',
          aciklama: 'Kuru ve gevşek bir örtü kullan. Hasarlı ayakla zorunlu olmadıkça yürüme. Karla sürtme veya masaj yapma.',
        },
        {
          ikon: 'thermometer',
          baslik: 'Yeniden donma riskini düşün.',
          aciklama: 'Çözüldükten sonra tekrar donabilecek dokuyu sahada çözmeye çalışma. Bölgeyi koruyup güvenli nakil için yardım iste.',
        },
        {
          ikon: 'cancel',
          baslik: 'Doğrudan ısıdan kaçın.',
          aciklama: 'Uyuşmuş deri kolayca yanabilir. Sobaya yaklaştırma, sıcak su torbası veya saç kurutma makinesi kullanma.',
        },
      ],
      guvenliIpuclari: ['Soğuktan çık.', 'Gevşekçe ört.', 'Yardım iste.'],
      kacinilmasiGerekenler: ['Kar sürme.', 'Masaj yapma.', 'Sobaya tutma.'],
      ozelDurum: {
        ikon: 'water-outline',
        baslik: 'Tıbbi yardıma hemen ulaşılamıyorsa',
        aciklama: 'Hipotermi ve tekrar donma riski yoksa sağlık görevlisinin yönlendirmesiyle ılık su kullanılabilir. Suyun sıcaklığını uyuşan elle sınama.',
      },
      kaynak: 'CDC • NHS • Mayo Clinic',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Donan Bölge Isındıktan Sonra',
      ozet: 'Isınmayla ağrı, şişlik veya kabarcık oluşabilir. Hasarın derinliği ilk bakışta belli olmayabilir.',
      yapilacaklar: [
        {
          ikon: 'bandage',
          baslik: 'Deriyi temiz ve korunaklı tut.',
          aciklama: 'Gevşek, temiz bir örtü kullan. Parmaklar birbirine sürtüyorsa aralarına temiz gazlı bez yerleştir. Sıkı sargı yapma.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Kabarcıkları olduğu gibi bırak.',
          aciklama: 'Su veya kan dolu kabarcıkları patlatma. Üzerine ev yapımı karışım sürme. Bölgeyi sağlık ekibine göster.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Tekrar basınç uygulama.',
          aciklama: 'Ayak etkilenmişse gereksiz yere üstüne basma. Şişmiş ayağı dar ayakkabıya zorlamak yerine taşıma için yardım iste.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Deri ve duyuyu takip et.',
          aciklama: 'Kalıcı hissizlik, koyulaşma, şiddetli ağrı veya kabarcık acil değerlendirme gerektirir. İlk düzelmeyle kontrolü atlama.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Tekrar soğumayı engelle.',
          aciklama: 'Dışarı çıkmayı ertele. Sağlık ekibinin bakım ve kontrol planına uy. Hassas deriyi sürtünmeden ve soğuktan koru.',
        },
      ],
      guvenliIpuclari: ['Kuru tut.', 'Baskıyı azalt.', 'Kontrole git.'],
      kacinilmasiGerekenler: ['Kabarcığı patlatma.', 'Sıkı sarma.', 'Yeniden dondurma.'],
      ozelDurum: {
        ikon: 'clipboard-list-outline',
        baslik: 'Muayenede anlatılacaklar',
        aciklama: 'Yaklaşık ne kadar soğukta kaldığını, ısınmanın saatini ve bölgenin yeniden soğuyup soğumadığını söyle. Renk ve his değişimlerini tarif et.',
      },
      kaynak: 'CDC • NHS • Mayo Clinic',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'yuksek-irtifa-hastaligi',
    kategori: 'saglik',
    ad: 'Yüksek irtifa hastalığı',
    ikon: 'image-filter-hdr',
    oncesi: {
      baslik: 'Yükseğe Çıkmadan Önce',
      ozet: 'Yaklaşık 2.500 metreye ve üzerine hızla çıkmak irtifa hastalığına yol açabilir. İyi kondisyon tek başına koruma sağlamaz.',
      yapilacaklar: [
        {
          ikon: 'image-filter-hdr',
          baslik: 'Kademeli yüksel.',
          aciklama: 'Deniz seviyesinden doğrudan yüksekte gecelemeye geçme. Daha alçak bir noktada uyum için zaman planla.',
        },
        {
          ikon: 'tent',
          baslik: 'Geceyi nerede geçireceğini hesapla.',
          aciklama: 'Yalnızca zirve yüksekliğine bakma. Her gece uyuyacağın yerin yüksekliğini ve gerektiğinde daha alçak kamp seçeneğini öğren.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Özel durumunu hekimle konuş.',
          aciklama: 'Önceki irtifa hastalığı, kalp veya akciğer sorunun varsa çıkış planını paylaş. Koruyucu ilaca kendi kendine başlama.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Grupta belirtileri konuş.',
          aciklama: 'Yükseğe çıktıktan sonra başlayan baş ağrısı, bulantı, sersemlik veya olağan dışı yorgunluğu birbirinizden saklamayın.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Güvenli iniş rotası hazırla.',
          aciklama: 'Hava bozduğunda kullanılabilecek iniş yolunu, en yakın sağlık noktasını ve yardım çağırma yöntemini önceden belirle.',
        },
      ],
      guvenliIpuclari: ['Yavaş yüksel.', 'Uyum günü ayır.', 'İniş yolu seç.'],
      kacinilmasiGerekenler: ['Belirtiyi gizleme.', 'Hızlı çıkma.', 'Kendin ilaç alma.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'İlk günlerde',
        aciklama: 'Hızlı çıkıştan sonra yoğun eforu ertele. Normal sıvı ihtiyacını karşıla. Alkolden kaçın. Uyku ilacı kullanmadan önce hekime danış.',
      },
      kaynak: 'NHS • CDC Yellow Book',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Yüksekte Rahatsızlandım',
      ozet: 'Yeni baş ağrısına bulantı, baş dönmesi veya olağan dışı yorgunluk eklendiyse yükselmeyi durdur ve arkadaşına söyle.',
      yapilacaklar: [
        {
          ikon: 'cancel',
          baslik: 'Daha yükseğe gitme.',
          aciklama: 'Hafif belirtilerde bulunduğun yükseklikte dinlen. Tam düzelmeden daha yukarıda konaklama. Kötüleşirsen bekleme.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Denge ve bilinci kontrol et.',
          aciklama: 'Düz yürüyememe, davranış değişikliği, kafa karışıklığı veya aşırı uyku hâli ciddi irtifa hastalığı belirtisi olabilir.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'İstirahatte nefes darlığına dikkat et.',
          aciklama: 'Dinlenirken soluk alamama, artan öksürük veya köpüklü balgam acildir. Yürüyüşü sürdürme.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Ağır belirtide 112’yi ara.',
          aciklama: 'Koordinat, yaklaşık yükseklik, son gece nerede uyuduğun ve belirtileri bildir. Dağda kurtarma gerektiğini belirt.',
        },
        {
          ikon: 'arrow-down',
          baslik: 'Güvenli ve destekli iniş sağla.',
          aciklama: 'Ağır veya kötüleşen belirtilerde mümkünse hemen daha alçak yere in. Hastayı yalnız veya yürümeye zorlayarak gönderme.',
        },
      ],
      guvenliIpuclari: ['Yükselmeyi bırak.', 'Arkadaşına söyle.', 'Kötüleşince in.'],
      kacinilmasiGerekenler: ['Yalnız inme.', 'Zirveye zorlama.', 'Ağır belirtiyle bekleme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Hafif belirtiler geçmiyorsa',
        aciklama: 'Bir gün içinde düzelme yoksa daha alçağa in ve sağlık desteği al. Belirtiler ağırlaşıyorsa bir gün dolmasını bekleme.',
      },
      kaynak: 'NHS • CDC Yellow Book',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Daha Alçağa İndikten Sonra',
      ozet: 'İnişle rahatlasan bile şiddetli solunum veya denge sorunu yaşadıysan sağlık değerlendirmesini sürdür.',
      yapilacaklar: [
        {
          ikon: 'heart-pulse',
          baslik: 'Nefesini dinlenirken izle.',
          aciklama: 'Konuşmakta zorlanma, dinlenirken nefes darlığı veya morarma varsa 112’ye haber ver. Kişiyi efor harcamaya zorlama.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Kişiyi yalnız bırakma.',
          aciklama: 'Konuşma, uyanıklık ve dengeyi takip et. Belirti yeniden başlarsa ekibe bildir ve güvenli iniş planına uy.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Yükseklik geçmişini kaydet.',
          aciklama: 'Ulaştığın en yüksek noktayı, uyuduğun yerleri, şikâyetin başladığı saati ve inişle değişimini sağlık ekibine anlat.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Yeniden tırmanmayı ertele.',
          aciklama: 'Belirtiler tamamen bitmeden tekrar yükselme. Ağır irtifa hastalığından sonra geri dönüşü bir hekimle değerlendir.',
        },
        {
          ikon: 'map-outline',
          baslik: 'Sonraki rotayı değiştir.',
          aciklama: 'Hızlı yükseldiğin bölümü belirle. Bir sonraki yolculuk için daha alçak konaklama, uyum günleri ve alternatif iniş ekle.',
        },
      ],
      guvenliIpuclari: ['Dinlen.', 'Geçmişini anlat.', 'Rotayı yenile.'],
      kacinilmasiGerekenler: ['Hemen yükselme.', 'Hastayı yalnız bırakma.', 'Takibi kesme.'],
      ozelDurum: {
        ikon: 'stethoscope',
        baslik: 'İnişe rağmen şikâyet sürüyorsa',
        aciklama: 'Her baş ağrısı veya nefes darlığı irtifadan kaynaklanmaz. Devam eden yakınmalar için tıbbi yardım al. Bilinç değişikliğinde hemen 112’yi ara.',
      },
      kaynak: 'NHS • CDC Yellow Book',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'temizlik-urunu-kazasi',
    kategori: 'saglik',
    ad: 'Temizlik ürünü kazası',
    ikon: 'spray-bottle',
    oncesi: {
      baslik: 'Temizlik Ürünü Kullanmadan',
      ozet: 'Aynı yüzeyde farklı temizlik ürünlerini karıştırmak tehlikeli buhar çıkarabilir. Her seferinde tek ürün kullan.',
      yapilacaklar: [
        {
          ikon: 'book-open-variant',
          baslik: 'Önce etiketi oku.',
          aciklama: 'Ürünün nerede, hangi miktarda ve ne kadar süreyle kullanılacağını öğren. Uyarı simgelerini ve ilk yardım bölümünü bul.',
        },
        {
          ikon: 'cancel',
          baslik: 'Ürünleri karıştırma.',
          aciklama: 'Bir ürünün üzerine başka bir temizleyici dökme. Önceki ürünün kalıntısı bile tepkimeye girebilir. Etiket dışı karışım hazırlama.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Hava akışı sağla.',
          aciklama: 'İşe başlamadan uygun havalandırma sağla. Etiketin önerdiği eldiven ve sıçrama riski varsa göz koruması kullan.',
        },
        {
          ikon: 'lock-outline',
          baslik: 'Kendi ambalajında sakla.',
          aciklama: 'İçecek şişesine aktarma. Kapağı kapatıp gıdalardan ayrı ve çocukların erişemeyeceği kilitli yerde tut.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'İki numarayı ayırt et.',
          aciklama: 'Zehirlenme danışmanlığı için UZEM 114’ü kaydet. Nefes güçlüğü, nöbet veya bilinç değişikliğinde önce 112’yi ara.',
        },
      ],
      guvenliIpuclari: ['Etiketi oku.', 'Ortamı havalandır.', 'Tek ürün kullan.'],
      kacinilmasiGerekenler: ['Ürünleri karıştırma.', 'Şişeyi değiştirme.', 'Çocuğa açık bırakma.'],
      ozelDurum: {
        ikon: 'water-outline',
        baslik: 'Göze sıçrama ihtimali varsa',
        aciklama: 'Çalışmadan önce temiz akan suya nasıl ulaşacağını belirle. Göze kimyasal kaçarsa ürünü araştırmak için durulamayı geciktirme.',
      },
      kaynak: 'Hacettepe • Sağlık Bakanlığı • Poison Control',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Temizlik Ürününe Maruz Kaldım',
      ozet: 'Teması sonlandır. Buhar varsa temiz havaya çık. Göz veya cilt temasında güvenli yerde hemen bol suyla durulamaya başla.',
      yapilacaklar: [
        {
          ikon: 'weather-windy',
          baslik: 'Buhar soluduysan uzaklaş.',
          aciklama: 'Dışarıda temiz havaya geç. Yoğun buhar olan yere geri girme. İçeride kalan biri varsa kendin girmeden 112’yi ara.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Gözü en az 15–20 dakika yıka.',
          aciklama: 'Temiz, oda sıcaklığında suyu hafifçe akıt. Göz kapaklarını açık tutup kırp. Varsa lensi kolayca çıkar ve durulamayı sürdür.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Cildi en az 15 dakika durula.',
          aciklama: 'Sıvı bulaşmış giysiyi güvenle çıkar. Cildi bol akan suyla yıka. Ovuşturma veya başka bir maddeyle nötrleştirmeye çalışma.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Yutulduysa kusturma.',
          aciklama: 'Hemen 114’ten ürüne özel bilgi al. Bilinci bozuk veya yutamayan kişiye ağızdan hiçbir şey verme. Ciddi belirtide önce 112’yi ara.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Ağır belirtide 112’yi ara.',
          aciklama: 'Nefes darlığı, nöbet, bayılma veya uyandırılamama acildir. Bir başkası varsa sen durularken o aramayı yapsın.',
        },
      ],
      guvenliIpuclari: ['Temiz havaya çık.', 'Suyla durula.', '114’ten bilgi al.'],
      kacinilmasiGerekenler: ['Kusturma.', 'Gözünü ovalama.', 'Buhara geri girme.'],
      ozelDurum: {
        ikon: 'clipboard-list-outline',
        baslik: 'Telefonda hangi bilgi gerekli?',
        aciklama: 'Yaşı, ürün adını, tahmini miktarı, temas yolunu ve saati söyle. Etiketi almak için buharlı ortama dönme. Durulamayı telefon için kesme.',
      },
      kaynak: 'Hacettepe • Sağlık Bakanlığı • Poison Control',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Kimyasal Temastan Sonra',
      ozet: 'İlk yakınmalar hafiflese de bazı etkiler gecikebilir. 114’ün veya sağlık ekibinin ürüne özel takip talimatına uy.',
      yapilacaklar: [
        {
          ikon: 'eye-outline',
          baslik: 'Gözdeki değişimi önemse.',
          aciklama: 'Şiddetli ağrı veya görmede azalma varsa yıkadıktan hemen sonra acil değerlendirme al. Süren kızarıklığı da bildir.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Nefesini takip et.',
          aciklama: 'Artan öksürük, hırıltı, göğüste sıkışma veya nefes darlığı gelişirse 112’yi ara. Hangi ürünü soluduğunu belirt.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'İkinci teması önle.',
          aciklama: 'Kirli giysileri başkalarından ayrı tut. Ürüne çıplak elle dokunma. Temizleme veya atma yöntemini uzmana sor.',
        },
        {
          ikon: 'door-closed',
          baslik: 'Odayı kullanıma kapat.',
          aciklama: 'Yoğun buhar ya da döküntü devam ediyorsa çocukları ve hayvanları uzak tut. Güvenli olduğu doğrulanmadan geri girme.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Yapılan ilk yardımı kaydet.',
          aciklama: 'Temas saatini, belirtileri ve yıkama süresini not et. Güvenliyse ürün etiketinin fotoğrafını sağlık ekibine göster.',
        },
      ],
      guvenliIpuclari: ['Belirtileri takip et.', 'Etiketi sakla.', 'Talimatı uygula.'],
      kacinilmasiGerekenler: ['Koklayarak deneme.', 'Krem sürme.', 'Kirli giysiyi giyme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Koku azaldıysa',
        aciklama: 'Kokuyu artık almamak tek başına güvenlik göstergesi değildir. Döküntüyü başka ürünle temizleme. Tehlike sürüyorsa güvenli yerden yardım iste.',
      },
      kaynak: 'Hacettepe • Sağlık Bakanlığı • Poison Control',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'toplu-gida-zehirlenmesi',
    kategori: 'saglik',
    ad: 'Toplu gıda zehirlenmesi',
    ikon: 'food-off-outline',
    oncesi: {
      baslik: 'Toplu Yemekten Önce',
      ozet: 'Aynı yemeği birçok kişi yiyecekse küçük bir saklama veya hazırlama hatası çok kişiyi etkileyebilir.',
      yapilacaklar: [
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Ellerini sabunla yıka.',
          aciklama: 'Yemek hazırlamadan önce, çiğ gıdaya dokunduktan ve tuvaletten sonra ellerini su ve sabunla en az 20 saniye yıka.',
        },
        {
          ikon: 'silverware-fork-knife',
          baslik: 'Çiğ ve pişmiş gıdayı ayır.',
          aciklama: 'Çiğ etin suyunun salataya ve hazır yiyeceklere damlamasını önle. Ayrı kesme tahtası ve temiz servis gereci kullan.',
        },
        {
          ikon: 'thermometer',
          baslik: 'Pişmeyi ölçerek doğrula.',
          aciklama: 'Etin yalnızca rengine güvenme. Gıdaya uygun güvenli iç sıcaklığa ulaştığını temiz bir gıda termometresiyle kontrol et.',
        },
        {
          ikon: 'snowflake',
          baslik: 'Bekletme süresini izle.',
          aciklama: 'Çabuk bozulanları en geç 2 saatte soğut. Ortam yaklaşık 32 °C’nin üzerindeyse bu süre 1 saate iner. Sıcak ve soğuk zinciri koru.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Ürün bilgilerini sakla.',
          aciklama: 'Servis saatini, menüyü ve tedarikçiyi not et. Ambalajdaki parti numarası ve fiş, olası bir ortak kaynağı bulmayı kolaylaştırır.',
        },
      ],
      guvenliIpuclari: ['Ellerini yıka.', 'Çiğ gıdayı ayır.', 'Saati kaydet.'],
      kacinilmasiGerekenler: ['Kirli bıçak kullanma.', 'Sıcakta bekletme.', 'Hastayken pişirme.'],
      ozelDurum: {
        ikon: 'cancel',
        baslik: 'Hazırlayan kişide kusma veya ishal varsa',
        aciklama: 'Başkalarına yemek hazırlamasın. Norovirüs olasılığında belirtiler bittikten sonra en az 48 saat geçmesini ve varsa daha uzun resmî süreyi beklesin.',
      },
      kaynak: 'Sağlık Bakanlığı • Tarım ve Orman Bakanlığı • CDC',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Yemekten Sonra Çok Kişi Hasta',
      ozet: 'Aynı yemekten sonra birkaç kişide kusma, ishal veya karın ağrısı varsa şüpheli servisi durdur. Önce ağır belirtileri kontrol et.',
      yapilacaklar: [
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Acil belirtilerde 112’yi ara.',
          aciklama: 'Bilinç değişikliği, bayılma, solunum veya yutma güçlüğü varsa bekleme. Adresi ve etkilenen kişi sayısını bildir.',
        },
        {
          ikon: 'cancel',
          baslik: 'Şüpheli gıdayı servis etme.',
          aciklama: 'Başkalarının da yemesini engelle. Tadına bakarak doğrulamaya çalışma. Yemekhane, okul veya etkinlik sorumlusuna haber ver.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Sıvı kaybını azalt.',
          aciklama: 'Bilinci açık ve rahat yutabilen kişiye küçük ve sık yudumlarla güvenli sıvı ver. Bilinci bozuk kişiye ağızdan hiçbir şey verme.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Ciddi belirtilerde sağlık yardımı al.',
          aciklama: 'Kanlı ishal, yüksek ateş, sıvı tutamama veya çok az idrar acil değerlendirme gerektirir. Kendi kendine antibiyotik başlama.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Ortak bilgileri kaydet.',
          aciklama: 'Kimlerin ne zaman ne yediğini ve belirtilerin başlama saatini not et. Sağlık kuruluşuna birden fazla kişinin etkilendiğini söyle.',
        },
      ],
      guvenliIpuclari: ['Servisi durdur.', 'Saati not et.', 'Sağlık desteği al.'],
      kacinilmasiGerekenler: ['Kusturma.', 'Gıdayı tattırma.', 'Rastgele ilaç verme.'],
      ozelDurum: {
        ikon: 'account-group-outline',
        baslik: 'Çocuk, gebe veya ileri yaşta biri varsa',
        aciklama: 'Sıvı kaybı veya enfeksiyon daha ciddi seyredebilir. Bağışıklığı baskılanmış kişilerde de sağlık desteğine erken başvur. Kişiyi kusturmaya çalışma.',
      },
      kaynak: 'Sağlık Bakanlığı • Tarım ve Orman Bakanlığı • CDC',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Gıda Zehirlenmesi Şüphesi Sonrası',
      ozet: 'Sağlık değerlendirmesiyle birlikte gıda güvenliği bildirimi de yap. En son yediğin yemek her zaman hastalığın kaynağı olmayabilir.',
      yapilacaklar: [
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Gıda ihbarını Alo 174’e ilet.',
          aciklama: 'İşletme adı, açık adres, ürün, tarih ve etkilenen kişi sayısını paylaş. Tıbbi acil durumda önce 112’yi ara.',
        },
        {
          ikon: 'receipt',
          baslik: 'Ambalaj ve fişi koru.',
          aciklama: 'Parti numarasıyla son tüketim tarihini kaydet. Şüpheli kalanı kimsenin yemeyeceği şekilde ayır. Numune için yetkililerin talimatını izle.',
        },
        {
          ikon: 'calendar-month-outline',
          baslik: 'Önceki günleri de düşün.',
          aciklama: 'Sağlık ekibi için son bir haftada yediğin gıdaları, gittiğin etkinlikleri ve benzer belirti gösteren kişileri hatırlamaya çalış.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Başkalarına bulaşmayı önle.',
          aciklama: 'Tuvalet sonrası ve yemek öncesi elleri sabunla yıka. Norovirüs şüphesinde belirtiler geçince en az 48 saat daha başkasına yemek hazırlama.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'İyileşmeyi takip et.',
          aciklama: 'İshal üç günü aşarsa sağlık kuruluşuna başvur. Kanlı ishal, sıvı tutamama veya belirgin susuzlukta bu süreyi bekleme.',
        },
      ],
      guvenliIpuclari: ['Fişi sakla.', 'İhbarı yap.', 'Sıvı alımını izle.'],
      kacinilmasiGerekenler: ['Şüpheli gıdayı yeme.', 'İlacı paylaşma.', 'İsimleri yayımlama.'],
      ozelDurum: {
        ikon: 'clipboard-list-outline',
        baslik: 'Yeni hastalar çıkarsa',
        aciklama: 'Yeni belirtileri ve başlangıç saatlerini sağlık ekibine bildir. Kesin kaynak belirlenmeden tek bir yemeği sorumlu ilan etme. Kişisel bilgileri koru.',
      },
      kaynak: 'Sağlık Bakanlığı • Tarım ve Orman Bakanlığı • CDC',
      kontrolEdilecek: true,
    },
  },
];

// saglik.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = {};

export default yeniSenaryolar;
