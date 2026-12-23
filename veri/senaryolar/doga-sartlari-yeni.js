// Bu dosya "doga-sartlari" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = [
  {
    id: 'dagda-yon-kaybi',
    kategori: 'doga-sartlari',
    ad: 'Dağda yön kaybı',
    ikon: 'compass-outline',
    oncesi: {
      baslik: 'Dağ Yürüyüşünden Önce',
      ozet: 'Sis, gün batımı veya işaretsiz bir ayrım yönünü kaybetmene yol açabilir. Yola çıkmadan bir dönüş planı bırak.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Rotayı ve süreyi incele.',
          aciklama: 'Başlangıç, kavşak, su noktası ve dönüş rotasını haritada bul. Hava kararmadan geri dönebilmek için son dönüş saatini belirle.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Bir kişiye planını gönder.',
          aciklama: 'Rotayı, grup sayısını, araç plakasını ve dönüş saatini paylaş. Zamanında dönmezsen kimin yardım isteyeceğini netleştir.',
        },
        {
          ikon: 'compass-outline',
          baslik: 'Haritayı çevrimdışı hazırla.',
          aciklama: 'Haritayı indirip bağlantısız açmayı dene. Kâğıt harita ve pusula taşı. Yön bulmayı yürüyüşten önce öğren.',
        },
        {
          ikon: 'bag-personal-outline',
          baslik: 'Beklemeye de hazırlıklı ol.',
          aciklama: 'Fener, düdük, sıcak tutan kat, yağmurluk, yedek güç, ilk yardım malzemesi, su ve ek yiyecek taşı.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Kavşaklarda grup kuralı belirle.',
          aciklama: 'Her yol ayrımında grubu topla. En yavaş kişiye uygun ilerle. Sis bastırınca arayı açma ve kestirme arama.',
        },
      ],
      guvenliIpuclari: ['Planı paylaş.', 'Haritayı indir.', 'Düdük taşı.'],
      kacinilmasiGerekenler: ['Gruptan ayrılma.', 'Şarja bel bağlama.', 'Geç saatte başlama.'],
      ozelDurum: {
        ikon: 'weather-fog',
        baslik: 'Görüş düşmeye başlıyorsa',
        aciklama: 'Son kesin konumunu, saati ve patika işaretini not et. Geri dönüş yolu hâlâ açıkken yürüyüşü kısalt. Zirveye ulaşmayı öncelik yapma.',
      },
      kaynak: 'ABD Ulusal Park Servisi • 112 Acil Çağrı',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Dağda Yolumu Kaybettim',
      ozet: 'Yürümeyi durdur. Düşme ve hava tehlikesinden uzak bir noktada konumunu değerlendir. Rastgele aşağı inme.',
      yapilacaklar: [
        {
          ikon: 'map-marker-outline',
          baslik: 'Son kesin noktanı bul.',
          aciklama: 'Harita, işaretler ve çevreni karşılaştır. Patikayı kesin tanıyor ve güvenle dönebiliyorsan son bilinen noktaya dön.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Dönüşten emin değilsen 112’yi ara.',
          aciklama: 'Koordinat, son levha, hareket yönü, kişi sayısı, yaralanma ve hava koşullarını söyle. Pil düzeyini de bildir.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Yardım çağırdıktan sonra yerinde kal.',
          aciklama: 'Acil tehlike veya ekip talimatı yoksa bildirilen noktadan ayrılma. Taşınman gerekirse yeni konumu ve yönü ilet.',
        },
        {
          ikon: 'weather-pouring',
          baslik: 'Soğuğa ve ıslaklığa karşı korun.',
          aciklama: 'Rüzgârdan korunaklı bir noktada kuru kat giy. Dere yatağı, uçurum kenarı ve taş düşme hattında bekleme.',
        },
        {
          ikon: 'flashlight',
          baslik: 'Fark edilmeyi kolaylaştır.',
          aciklama: 'Parlak giysiyi görünür tut. Ses veya ışık duyduğunda düdük ve fenerle işaret ver. Telefonu güç tasarrufuna al.',
        },
      ],
      guvenliIpuclari: ['Dur ve değerlendir.', 'Konumunu ilet.', 'Sıcak kal.'],
      kacinilmasiGerekenler: ['Dereyi takip etme.', 'Gelişigüzel yürüme.', 'Grubu bölme.'],
      ozelDurum: {
        ikon: 'signal-cellular-3',
        baslik: 'Şebeke yoksa',
        aciklama: 'Sinyal için uçuruma ya da tepeye tırmanma. Varsa uydu acil yardım cihazını kullan. SMS de şebeke gerektirir. Görünür kal ve grubu ayırma.',
      },
      kaynak: 'ABD Ulusal Park Servisi • 112 Acil Çağrı',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Arama Ekibi Sana Ulaştığında',
      ozet: 'Ekibi görsen bile tehlikeli zeminden koşarak geçme. Birlikte güvenli dönüş için konumunu koru ve yönlendirme bekle.',
      yapilacaklar: [
        {
          ikon: 'flashlight',
          baslik: 'Yerini işaretle.',
          aciklama: 'Düdük veya ışıkla dikkat çek. Feneri doğrudan kurtarıcının gözüne tutma. Güvenli geçiş yolunu ekibin belirlemesini bekle.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Grubun durumunu aktar.',
          aciklama: 'Yanındaki kişileri say. Ayrılan biri varsa son görülme saati, yönü, kıyafeti ve taşıdığı malzemeleri anlat.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Şikâyetlerini açıkça söyle.',
          aciklama: 'Üşüme, uyuşma, baş dönmesi, düşme veya ayak bileği ağrısını bildir. Yürümeyi sürdürüp sürdüremediğini ekiple değerlendir.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Dönüşü ekiple tamamla.',
          aciklama: 'Tanıdık bir işaret görsen bile tek başına ayrılma. İniş boyunca seni yönlendiren görevlinin talimatını izle.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenle döndüğünü bildir.',
          aciklama: 'Güvenli noktaya ulaşınca planını bıraktığın kişiye haber ver. Kendi imkânınla çıktıysan arama ekibini hemen bilgilendir.',
        },
      ],
      guvenliIpuclari: ['İşaret ver.', 'Eksikleri bildir.', 'Dönüşü haber ver.'],
      kacinilmasiGerekenler: ['Koşarak yaklaşma.', 'Ağrıyı gizleme.', 'Ekipten ayrılma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Kaybolan arkadaşını arıyorsan',
        aciklama: 'Son buluşma noktasını ve arkadaşının olası rotasını 112’ye ilet. Haber vermeden parkur dışına çıkıp ikinci bir kayıp durumuna yol açma.',
      },
      kaynak: 'ABD Ulusal Park Servisi • 112 Acil Çağrı',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'kiyida-beklenmedik-dalga',
    kategori: 'doga-sartlari',
    ad: 'Kıyıda beklenmedik dalga',
    ikon: 'waves',
    oncesi: {
      baslik: 'Dalgaya Açık Kıyıya Gitmeden',
      ozet: 'Bazı dalgalar öncekilerden çok daha ileri ulaşabilir. Kuru görünen kumsal veya kayalık her zaman güvenli değildir.',
      yapilacaklar: [
        {
          ikon: 'waves',
          baslik: 'Dalga ve kıyı uyarılarına bak.',
          aciklama: 'Kuvvetli dalga uyarısı varsa kayalık kıyı, mendirek ve iskele gezisini ertele. Yerel yasaklara uy.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Geri çekilme yolu belirle.',
          aciklama: 'Arkanda duvar veya dik kaya olan dar kıyıda kalma. İç kesime ve daha yüksek yere giden açık yolu seç.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Denizi gözden kaçırma.',
          aciklama: 'Fotoğraf çekerken veya balık tutarken bile dalgaları izleyebileceğin bir konum seç. Suya sırtını dönme.',
        },
        {
          ikon: 'pine-tree',
          baslik: 'Kıyıdaki kütüklerden uzak dur.',
          aciklama: 'Dalgalar ağır ağaç gövdelerini kaldırıp yuvarlayabilir. Kütüğe oturma veya yanında durma.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Çocukları yakında tut.',
          aciklama: 'Oyun yerini suyun erişiminden uzak seç. Köpeğini tasmalı tut. Suya düşen eşyanın peşinden koşmamayı konuş.',
        },
      ],
      guvenliIpuclari: ['Denizi izle.', 'Çıkışı açık tut.', 'Yüksek yer seç.'],
      kacinilmasiGerekenler: ['Kütüğe oturma.', 'Kayalığa inme.', 'Sırtını dönme.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Deniz bir süredir sakinse',
        aciklama: 'Küçük dalgaların ardından daha büyük bir dalga gelebilir. Birkaç dakika izlemek veya başkalarının orada durması güvenlik garantisi vermez.',
      },
      kaynak: 'ABD Ulusal Hava Servisi • RNLI • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Büyük Bir Dalga Yaklaşıyor',
      ozet: 'Deniz birden kıyının çok içine ulaşıyorsa eşyaları bırakıp daha yüksek ve açık bir yere çekil.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Suyun yolundan uzaklaş.',
          aciklama: 'İçeriye ve yukarıya doğru ilerle. Islak kayalara basmaktan ve dalga ile duvar arasında sıkışmaktan kaçın.',
        },
        {
          ikon: 'bullhorn-outline',
          baslik: 'Yakınındakileri uyar.',
          aciklama: 'Çocukları güvenli tarafa yönlendir. Dalganın oynattığı kütük, taş ve diğer ağır cisimlerden uzak kal.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Suya çekildiysen yüzünü yukarıda tut.',
          aciklama: 'İlk anda hızla yüzmek yerine nefesini düzenle. Başını geriye bırak, kulaklarının suya girmesine izin ver ve yüzeyde kal.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Görünür olmaya çalış.',
          aciklama: 'Dengeni koruyabiliyorsan elini kaldırıp yardım iste. Yüzen bir destek varsa tutun ve kurtarıcının talimatlarını izle.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Kıyıdaysan 112’yi ara.',
          aciklama: 'Kişiyi en son nerede gördüğünü, sürüklendiği yönü ve kıyıya ulaşım yolunu anlat. Görevli varsa hemen uyar.',
        },
      ],
      guvenliIpuclari: ['Yukarı çekil.', 'Yardım işareti ver.', 'Görüşü koru.'],
      kacinilmasiGerekenler: ['Eşya toplama.', 'Kütüğe yaklaşma.', 'Peşinden atlama.'],
      ozelDurum: {
        ikon: 'lifebuoy',
        baslik: 'Kıyıdan nasıl yardım edebilirsin?',
        aciklama: 'Dalgaların erişemediği sağlam bir yerden can simidi at. Gözünü kişiden ayırma. Hayvan veya insan kurtarmak için dalgalı suya atlama.',
      },
      kaynak: 'ABD Ulusal Hava Servisi • RNLI • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Dalga Geri Çekilince',
      ozet: 'Bir sonraki dalga daha ileri gelebilir. Kaybolan eşyayı aramak veya görüntü almak için su çizgisine geri dönme.',
      yapilacaklar: [
        {
          ikon: 'image-filter-hdr',
          baslik: 'Yüksek alanda buluş.',
          aciklama: 'Gruptakileri say. Eksik biri varsa son konumunu ve kıyafetini 112’ye bildir. Kıyıyı tek başına taramaya çalışma.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Sudan çıkan kişiyi kontrol et.',
          aciklama: 'Kişi tepkisizse 112’yi hoparlöre al. Normal solumuyorsa görevlinin yönlendirmesiyle canlandırmaya başla.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Soğuğu ve darbeyi değerlendir.',
          aciklama: 'Islak kişiyi rüzgârdan koru. Kayaya çarpmışsa boyun ve sırt yaralanması olabileceğini ekibe bildir.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Boğulma tehlikesini bildir.',
          aciklama: 'Su altında nefessiz kalan kişi iyi görünse bile tıbbi değerlendirme iste. Öksürük veya solunum güçlüğünde hemen yardım al.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Tehlikeli alanı tarif et.',
          aciklama: 'Kırılmış korkuluk, yerinden oynayan kütük veya yıkılmış geçiş varsa kıyı görevlilerine bildir. Kapalı yolu kullanma.',
        },
      ],
      guvenliIpuclari: ['Yüksekte kal.', 'Grubu kontrol et.', 'Solunumu izle.'],
      kacinilmasiGerekenler: ['Kıyıya dönme.', 'Islak kayaya çıkma.', 'Kırık geçidi kullanma.'],
      ozelDurum: {
        ikon: 'waves',
        baslik: 'Güçlü bir deprem de olduysa',
        aciklama: 'Sarsıntıdan sonra kıyıda olağan dışı çekilme veya yükselme tsunami belirtisi olabilir. Resmî uyarıyı beklemeden kıyıdan uzaklaşıp yükseğe çık.',
      },
      kaynak: 'ABD Ulusal Hava Servisi • RNLI • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'zararli-alg-cogalmasi',
    kategori: 'doga-sartlari',
    ad: 'Zararlı alg çoğalması',
    ikon: 'water-alert-outline',
    oncesi: {
      baslik: 'Göle veya Gölete Gitmeden',
      ozet: 'Bazı algler ve siyanobakteriler çoğaldığında insanlara ve hayvanlara zarar veren toksinler üretebilir. Görünüş tek başına tanı koydurmaz.',
      yapilacaklar: [
        {
          ikon: 'map-marker-outline',
          baslik: 'Yerel uyarıyı kontrol et.',
          aciklama: 'Yüzme alanının açık olduğunu belediyeden veya göl işletmesinden doğrula. Su kullanımı ve balık tüketimi uyarılarını ayrı oku.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Yüzeye uzaktan bak.',
          aciklama: 'Boya dökülmüş gibi çizgiler, köpüklü tabaka, olağan dışı renk veya kıyıda birikinti görürsen sudan uzak dur.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Yanına temiz su al.',
          aciklama: 'İçmek, elleri yıkamak ve hayvana vermek için yeterli güvenli su götür. Göl suyunu kaynatıp içmeyi planlama.',
        },
        {
          ikon: 'baby-face-outline',
          baslik: 'Çocukların oyun alanını seç.',
          aciklama: 'Sığ suda oynarken su yutabileceklerini düşün. Şüpheli tabakaların ve kıyıya vurmuş ölü balıkların uzağında kal.',
        },
        {
          ikon: 'dog',
          baslik: 'Hayvanları kontrol altında tut.',
          aciklama: 'Köpeğini tasmalı tut. Kıyı köpüğünü yalamasını veya durgun su içmesini engelle. Kendi su kabını götür.',
        },
      ],
      guvenliIpuclari: ['Levhaları oku.', 'Temiz su taşı.', 'Hayvanı yakın tut.'],
      kacinilmasiGerekenler: ['Göl suyunu içme.', 'Köpüğü elleme.', 'Renge güvenme.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Su berrak görünüyorsa',
        aciklama: 'Her zararlı çoğalma çıplak gözle fark edilemez. Yasak devam ederken berrak görünen başka bir noktadan suya girme.',
      },
      kaynak: 'CDC • ABD Çevre Koruma Ajansı • UZEM',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Suda Şüpheli Tabaka Var',
      ozet: 'Yüzmeyi ve su sıçratan etkinlikleri durdur. Çocukları ve hayvanları çıkar. Temas edenleri temiz suyla durula.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Sudan güvenle çık.',
          aciklama: 'Şüpheli birikintiye dokunmadan kıyıdan uzaklaş. Yakındaki kişilere gördüğün yeri söyle.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Cildini temizle.',
          aciklama: 'Islak giysiyi çıkar. Cildi temiz tatlı suyla iyice durula. Göl suyuyla yıkanma. Gözlerin etkilendiyse temiz suyla yıka.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Sprey ve damlacıklardan uzaklaş.',
          aciklama: 'Tekne veya su sporlarıyla havaya karışan küçük damlacıklar da rahatsızlık verebilir. Öksürük varsa temiz havaya geç.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Su yuttuysan danış.',
          aciklama: 'Belirti veya zehirlenme şüphesinde 114’ü ara. Gölün adını, saati ve teması anlat. Ciddi nefes darlığı veya bilinç bozukluğunda 112’yi ara.',
        },
        {
          ikon: 'dog',
          baslik: 'Hayvanın tüyünü yalamasını önle.',
          aciklama: 'Temiz suyla hemen durula. Şüpheli suyu içtiyse veya belirti gösteriyorsa beklemeden veterinerle görüş.',
        },
      ],
      guvenliIpuclari: ['Sudan çık.', 'Temiz suyla durula.', 'Teması bildir.'],
      kacinilmasiGerekenler: ['Suyu yutma.', 'Tabakayı toplama.', 'Hayvanı suya salma.'],
      ozelDurum: {
        ikon: 'cancel',
        baslik: 'Suyu kaynatmak çözüm mü?',
        aciklama: 'Kaynatma bu toksinleri gidermeyebilir, hatta yoğunluklarını artırabilir. İçme ve yemek hazırlama için güvenli başka bir kaynaktan su al.',
      },
      kaynak: 'CDC • ABD Çevre Koruma Ajansı • UZEM',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Alg Temasından Sonra',
      ozet: 'Döküntü, göz tahrişi, kusma, ishal ve öksürük gelişebilir. Sağlık görevlisine yakın zamanda suyla temas ettiğini söyle.',
      yapilacaklar: [
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Temas bilgilerini kaydet.',
          aciklama: 'Göl, kıyı noktası, saat ve hangi etkinliği yaptığını not et. Cilt teması, su yutma ve damlacık solumayı ayrı belirt.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Belirtilerde destek al.',
          aciklama: 'Süren yakınmalar için sağlık kuruluşuna başvur. Ciddi nefes darlığı, ağır güçsüzlük veya bayılmada 112’yi ara.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Eşyayı yeniden kullanmadan temizle.',
          aciklama: 'Islak giysileri yıka. Ayakkabı ve kullanılan malzemeleri temiz suyla durula. Çocukları kirli malzemeden uzak tut.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Gözlemini yetkiliye bildir.',
          aciklama: 'Göl işletmesine veya yerel yetkiliye şüpheli alanı tarif et. Numune almak için suya tekrar girme.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Yeniden açılma duyurusunu bekle.',
          aciklama: 'Rüzgâr yüzeydeki tabakayı dağıtsa bile risk sürebilir. Su kullanımı kısıtlamaları kaldırılana kadar bekle.',
        },
      ],
      guvenliIpuclari: ['Yakınmaları kaydet.', 'Eşyayı temizle.', 'Yasağı takip et.'],
      kacinilmasiGerekenler: ['Tekrar yüzme.', 'Numune alma.', 'Belirtiyi gizleme.'],
      ozelDurum: {
        ikon: 'dog',
        baslik: 'Hayvanda ani değişiklik varsa',
        aciklama: 'Aşırı salya, kusma, dengesizlik, titreme veya halsizlik acil veteriner değerlendirmesi gerektirebilir. Suya girilen yeri ve zamanı bildir.',
      },
      kaynak: 'CDC • ABD Çevre Koruma Ajansı • UZEM',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'dolu',
    kategori: 'doga-sartlari',
    ad: 'Dolu',
    ikon: 'weather-hail',
    oncesi: {
      baslik: 'Doludan Önce',
      ozet: 'Dolu kısa sürede başlayabilir. Uyarı alırsan güvenle ulaşabileceğin kapalı yeri yağış gelmeden seç.',
      yapilacaklar: [
        {
          ikon: 'weather-pouring',
          baslik: 'Uyarının ayrıntısını oku.',
          aciklama: 'MGM’nin uyarısında beklenen saatleri ve ilçeleri kontrol et. Açık hava etkinliğini gerekiyorsa erkene al veya ertele.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Sağlam bir bina belirle.',
          aciklama: 'Bahçeden, okul sahasından veya duraktan nereye geçeceğini düşün. Cam tavanlı bekleme alanına güvenme.',
        },
        {
          ikon: 'car',
          baslik: 'Aracını erken korumaya al.',
          aciklama: 'Uygunsa önceden kapalı ve su basma riski olmayan bir yere park et. Dolu başladıktan sonra örtü sermeye çıkma.',
        },
        {
          ikon: 'view-dashboard-outline',
          baslik: 'Pencere çevresini boşalt.',
          aciklama: 'Camları kapatıp perdeleri çek. Çocukların oyun alanını ve evcil hayvanları pencerelerden uzaklaştır.',
        },
        {
          ikon: 'bag-personal-outline',
          baslik: 'Yolda kalmaya hazırlan.',
          aciklama: 'Araçta battaniye, fener ve şarj kablosu bulundur. Seyahatten önce silecek ve farların çalıştığını kontrol et.',
        },
      ],
      guvenliIpuclari: ['Hava uyarısını aç.', 'Sığınacağın yeri seç.', 'Pencereleri kapat.'],
      kacinilmasiGerekenler: ['Cam tavan altını seçme.', 'Son ana kadar bekleme.', 'Çatıya çıkma.'],
      ozelDurum: {
        ikon: 'school-outline',
        baslik: 'Okul çıkışına denk geliyorsa',
        aciklama: 'Öğretmenle kapalı bekleme yerini kararlaştır. Ailenle gecikme ihtimalini konuş. Dolu altında servise veya arabaya koşma.',
      },
      kaynak: 'MGM • NOAA • Queensland • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Dolu Yağıyor',
      ozet: 'Önceliğin başını ve gözlerini koruyup sağlam bir çatı altına geçmek olsun. Kırılabilecek camlardan uzaklaş.',
      yapilacaklar: [
        {
          ikon: 'office-building-outline',
          baslik: 'Kapalı binaya gir.',
          aciklama: 'Pencere, cam kapı ve çatı pencerelerinin olmadığı bir bölüme geç. Dolu tanelerini yakından izlemek için cama yaklaşma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Açıktaysan başını koru.',
          aciklama: 'Sağlam binaya ilerlerken çanta veya kalın giysiyle başını ve enseni ört. Görüşünü kapatma.',
        },
        {
          ikon: 'car',
          baslik: 'Araç kullanıyorsan yavaşla.',
          aciklama: 'Ani fren yapma. Görüş bozulduğunda trafik şeridinin dışında güvenli bir yerde dur. Köprü altında yolu kapatma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Güvenli araçta kal.',
          aciklama: 'Camları kapalı ve kemerini takılı tut. Yüzünü yan camdan çevir. Cam kırılırsa kalın bir örtüyle kendini koru.',
        },
        {
          ikon: 'weather-lightning',
          baslik: 'Gök gürültüsünü dikkate al.',
          aciklama: 'Dolu hafiflese bile yıldırım tehlikesi sürebilir. Son gök gürültüsünden sonra en az 30 dakika güvenli yerde kal.',
        },
      ],
      guvenliIpuclari: ['Başını ört.', 'Camdan uzaklaş.', 'Güvenli yerde bekle.'],
      kacinilmasiGerekenler: ['Ağaç altına sığınma.', 'Aracı örtmeye çıkma.', 'Şeritte aniden durma.'],
      ozelDurum: {
        ikon: 'waves',
        baslik: 'Durduğun yer suyla doluyorsa',
        aciklama: 'Dolu ve sağanak aynı anda görülebilir. Suya araçla girme. Güvenli kuru bir yoldan yüksek alana geç. Mahsur kalırsan hemen 112’yi ara.',
      },
      kaynak: 'MGM • NOAA • Queensland • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Doludan Sonra',
      ozet: 'Yerde biriken buz taneleri kaymaya, çatlayan camlar kesiklere neden olabilir. Dışarı çıkmadan tehlikeyi kontrol et.',
      yapilacaklar: [
        {
          ikon: 'heart-pulse',
          baslik: 'Darbe alanları kontrol et.',
          aciklama: 'Başına darbe alan kişide bilinç kaybı, zor uyanma, nöbet veya hareket bozukluğu varsa hemen 112’yi ara.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Adımlarını kısa tut.',
          aciklama: 'Merdiven, rampa ve yaya geçidinde biriken dolu zemini kayganlaştırır. Ellerini boş tut ve varsa sağlam korkuluğu kullan.',
        },
        {
          ikon: 'view-dashboard-outline',
          baslik: 'Kırık camları güvene al.',
          aciklama: 'Çocukları ve hayvanları alandan uzak tut. Çatlamış camın altına geçme. Parçaları çıplak elle toplama.',
        },
        {
          ikon: 'car',
          baslik: 'Yola çıkmadan görüşü kontrol et.',
          aciklama: 'Ön cam görüşü bozacak kadar çatlamışsa sürme. Lambaları, aynaları ve silecekleri güvenli yerde kontrol et.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Çatıyı yerden gözle.',
          aciklama: 'Kırık kiremit veya sarkan bölüm varsa altından geçme. Kontrol ve onarım için uzman çağır.',
        },
      ],
      guvenliIpuclari: ['Sağlam ayakkabı giy.', 'Hasarı uzaktan incele.', 'Yeni uyarıları dinle.'],
      kacinilmasiGerekenler: ['Buzda koşma.', 'Camı elle ayıklama.', 'Çatıya tırmanma.'],
      ozelDurum: {
        ikon: 'water-outline',
        baslik: 'Tavan lambası yakınından su geliyorsa',
        aciklama: 'Islak düğmeye, armatüre veya elektrikli cihaza dokunma. O bölümü boşalt. Kıvılcım veya duman varsa uzaklaşıp 112’yi ara.',
      },
      kaynak: 'MGM • NOAA • Queensland • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'yogun-sis',
    kategori: 'doga-sartlari',
    ad: 'Yoğun sis',
    ikon: 'weather-fog',
    oncesi: {
      baslik: 'Sisli Yola Çıkmadan Önce',
      ozet: 'Sis bir virajın ardında görüşü aniden azaltabilir. Gecikmeyi göze al ve durabileceğin güvenli yerleri belirle.',
      yapilacaklar: [
        {
          ikon: 'weather-snowy',
          baslik: 'Güzergâhın tamamına bak.',
          aciklama: 'Sadece bulunduğun yere bakma. Yol üzerindeki vadilerde, kıyılarda ve alçak kesimlerde görüş farklı olabilir.',
        },
        {
          ikon: 'lightbulb-outline',
          baslik: 'Farları kontrol et.',
          aciklama: 'Kısa farları, arka lambaları ve varsa sis lambalarını dene. Otomatik farlar gündüz sisini her zaman algılamayabilir.',
        },
        {
          ikon: 'view-dashboard-outline',
          baslik: 'Camların iki yüzünü de temizle.',
          aciklama: 'İçte yağlı tabaka, dışta su damlaları ışığı dağıtır. Buğu çözücüyü ve silecekleri çalıştırmayı önceden dene.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Nerede bekleyebileceğini belirle.',
          aciklama: 'Yol dışında otopark, dinlenme tesisi veya uygun bir çıkış seç. Emniyet şeridini dinlenme yeri sayma.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yaya olarak görünür ol.',
          aciklama: 'Açık renkli veya yansıtıcı giysi giy. Kaldırım olan bir rota seç. Sürücünün seni gördüğünü varsayma.',
        },
      ],
      guvenliIpuclari: ['Hareket saatini ayarla.', 'Kısa farları dene.', 'Camları temizle.'],
      kacinilmasiGerekenler: ['Zamana karşı yarışma.', 'Yol kenarında bekleme.', 'Sadece otomatiğe güvenme.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Yolculuk zorunlu değilse',
        aciklama: 'Yoğun sis uyarısı ve kapanan yol varsa görüş düzelene kadar bekle. Servis veya otobüs beklerken taşıt yolundan geride dur.',
      },
      kaynak: 'MGM • ABD Ulusal Hava Servisi • Birleşik Krallık Ulaştırma Bakanlığı',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Sis Görüşü Kapatıyor',
      ozet: 'Hızını, görebildiğin boş yol içinde durabilecek kadar düşür. Uzun far sis perdesini daha parlak gösterebilir.',
      yapilacaklar: [
        {
          ikon: 'speedometer',
          baslik: 'Yavaşça hız azalt.',
          aciklama: 'Önündeki aracın aniden durabileceğini düşün. Takip mesafesini artır ve ani şerit değişiminden kaçın.',
        },
        {
          ikon: 'lightbulb-outline',
          baslik: 'Kısa farlarını yak.',
          aciklama: 'Gerekli olduğunda sis farlarını kullan. Sadece gündüz sürüş lambaları arka taraftan görünmeni sağlamayabilir.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Şeridini koru.',
          aciklama: 'Yol çizgilerini izle. Öndeki aracın arka ışıklarını takip etmek için ona yaklaşma. Görüş kapalıyken sollama yapma.',
        },
        {
          ikon: 'fan',
          baslik: 'Ön camdaki buğuyu gider.',
          aciklama: 'Buğu çözücü ve sileceklerle görüşünü açık tut. Telefon ve navigasyon ayarıyla uğraşma.',
        },
        {
          ikon: 'parking',
          baslik: 'Görüş iyice azaldığında dur.',
          aciklama: 'Trafiğin dışındaki otopark veya tesise güvenle girip dur. Hareketli şeritte durup yön arama. Tehlikeli yerde kaldıysan 112’yi ara.',
        },
      ],
      guvenliIpuclari: ['Mesafeyi artır.', 'Kısa farı kullan.', 'Güvenli yerde bekle.'],
      kacinilmasiGerekenler: ['Uzun far yakma.', 'Sollamaya çıkma.', 'Öndekine yapışma.'],
      ozelDurum: {
        ikon: 'shoe-print',
        baslik: 'Yolun karşısına geçeceksen',
        aciklama: 'Işıklı geçit veya üst geçit ara. Araçlar tamamen durmadan yola adım atma. Görüş yoksa güvenli yerde bekle.',
      },
      kaynak: 'MGM • ABD Ulusal Hava Servisi • Birleşik Krallık Ulaştırma Bakanlığı',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Sis Dağıldıktan Sonra',
      ozet: 'Kısa bir açıklık her yerde görüşün düzeldiği anlamına gelmez. Tekrar yola katılırken çevreni kontrol et.',
      yapilacaklar: [
        {
          ikon: 'eye-outline',
          baslik: 'Görüşün kalıcı olarak açılmasını bekle.',
          aciklama: 'Park yerinden çıkmadan önce hem yaklaşan trafiği hem de gireceğin yolu görebildiğine emin ol.',
        },
        {
          ikon: 'lightbulb-outline',
          baslik: 'Sis lambalarını kapat.',
          aciklama: 'Yoğun sis geçtiğinde güçlü arka sis lambası takip eden kişilerin gözünü alabilir. Aydınlatmayı koşullara uyarla.',
        },
        {
          ikon: 'car',
          baslik: 'Yola kontrollü biçimde dön.',
          aciklama: 'Sinyal ver, aynaları ve kör noktayı kontrol et. Yaklaşan araçların önüne çıkmadan yeterli boşluk bekle.',
        },
        {
          ikon: 'snowflake-thermometer',
          baslik: 'Gizli buz ihtimalini değerlendir.',
          aciklama: 'Sıcaklık donma noktasına yakınsa sisli ve nemli zemin buz tutmuş olabilir. Özellikle köprülerde temkinli ol.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Yol bilgisini yenile.',
          aciklama: 'İleride yeniden sis veya kaza olup olmadığını güvenli durakta öğren. Kapalı yola girmek için bariyerleri aşma.',
        },
      ],
      guvenliIpuclari: ['Aynaları kontrol et.', 'Yavaşça hızlan.', 'Mesafeyi koru.'],
      kacinilmasiGerekenler: ['Hızla zaman kazanmaya çalışma.', 'Viraja hızlı girme.', 'Kaza yerinde toplanma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Zincirleme kazaya rastlarsan',
        aciklama: 'Taşıt yoluna yürüyerek girme. Güvenle durabiliyorsan trafiğin dışına geç. 112’ye yol adını, gidiş yönünü ve son geçtiğin tabelayı bildir.',
      },
      kaynak: 'MGM • ABD Ulusal Hava Servisi • Birleşik Krallık Ulaştırma Bakanlığı',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'toz-firtinasi',
    kategori: 'doga-sartlari',
    ad: 'Toz fırtınası',
    ikon: 'weather-dust',
    oncesi: {
      baslik: 'Toz Fırtınasından Önce',
      ozet: 'Rüzgârın kaldırdığı ince toz nefes almayı zorlaştırabilir. Yoğun bir toz bulutu yolda görüşü aniden kesebilir.',
      yapilacaklar: [
        {
          ikon: 'weather-partly-cloudy',
          baslik: 'Bölgesel uyarıları izle.',
          aciklama: 'Meteorolojinin toz taşınımı ve kuvvetli rüzgâr uyarılarına bak. Açık hava etkinliğini daha temiz bir güne al.',
        },
        {
          ikon: 'home-outline',
          baslik: 'İçeride kalacağın yeri seç.',
          aciklama: 'Kapısı ve penceresi kapanan bir oda belirle. Klimanın dışarıdan hava alma ayarını önceden öğren.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Solunum ilaçlarını hazır tut.',
          aciklama: 'Astımın varsa hekiminle hazırladığın eylem planını gözden geçir. İlaçlarının yerini yakınına da göster.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Toz maskesinin uyumuna bak.',
          aciklama: 'Dışarı çıkmak zorunda kalırsan kullanmak için uygun boyda FFP2 maske edin. Burun ve yanaklarda boşluk kalmamalı.',
        },
        {
          ikon: 'car',
          baslik: 'Sürüşü önceden planla.',
          aciklama: 'Toz beklenen saatte açık arazide yolculuğu ertele. Yol üzerindeki güvenli dinlenme alanlarını haritada işaretle.',
        },
      ],
      guvenliIpuclari: ['Uyarıları aç.', 'İlaçlarını hazırla.', 'Kapalı yer seç.'],
      kacinilmasiGerekenler: ['Koşuya çıkma.', 'Riski küçümseme.', 'Yola plansız çıkma.'],
      ozelDurum: {
        ikon: 'account-group-outline',
        baslik: 'Kimler daha hassas olabilir?',
        aciklama: 'Çocuklar, ileri yaştakiler, kalp veya akciğer hastalığı olanlar daha fazla etkilenebilir. Yakınlarınla nasıl haberleşeceğini kararlaştır.',
      },
      kaynak: 'NSW Health • Queensland Health • Arizona DOT',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Toz Bulutu Yaklaşıyor',
      ozet: 'Açık havadaysan en yakın kapalı binaya geç. Araçtaysan görüş kaybolmadan güvenli bir durma yeri seç.',
      yapilacaklar: [
        {
          ikon: 'door-closed',
          baslik: 'Dışarıdan toz girişini azalt.',
          aciklama: 'Kapı ve pencereleri kapat. Uygunsa klimayı iç havayı çevirecek şekilde ayarla. Dışarıdan hava çeken cihazları kapat.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Eforu azalt.',
          aciklama: 'Koşmayı ve ağır işi bırak. Dışarıda kalman kaçınılmazsa yüzüne iyi oturan parçacık maskesi kullan.',
        },
        {
          ikon: 'car',
          baslik: 'Toz bulutuna girme.',
          aciklama: 'Önünü görebiliyorken hızını kontrollü düşür. Arkandaki trafiği kontrol ederek taşıt yolunun tümüyle dışına çık.',
        },
        {
          ikon: 'parking',
          baslik: 'Aracın içinde bekle.',
          aciklama: 'Güvenli bir alana tamamen park edince park frenini çek. Kemerini takılı tut, camları kapat ve görüşün açılmasını bekle.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Solunumunu takip et.',
          aciklama: 'Öksürük veya hışıltı başlarsa daha temiz havaya geç. Astımın varsa kişisel tedavi planını uygula.',
        },
      ],
      guvenliIpuclari: ['Kapalı yere geç.', 'Eforu kes.', 'Camları kapat.'],
      kacinilmasiGerekenler: ['Buluta doğru sürme.', 'Şeritte durma.', 'Toz içinde koşma.'],
      ozelDurum: {
        ikon: 'phone-in-talk-outline',
        baslik: 'Nefes almak zorlaşıyorsa',
        aciklama: 'Konuşmayı engelleyen nefes darlığı, göğüs ağrısı veya bayılma olursa 112’yi ara. Bulunduğun yeri ve toza maruz kaldığını söyle.',
      },
      kaynak: 'NSW Health • Queensland Health • Arizona DOT',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Toz Fırtınasından Sonra',
      ozet: 'Rüzgâr azalsa da ince toz bir süre havada kalabilir. Havalandırma ve yolculuk için koşulların düzelmesini bekle.',
      yapilacaklar: [
        {
          ikon: 'weather-partly-cloudy',
          baslik: 'Hava kalitesini yeniden kontrol et.',
          aciklama: 'Yerel uyarılara ve dışarıdaki görüşe bak. Hava hâlâ tozluysa dışarıda yapacağın işi ertele.',
        },
        {
          ikon: 'door-open',
          baslik: 'Doğru zamanda havalandır.',
          aciklama: 'Dış hava temizlendiğinde pencereleri aç. İçerideki havayı yeniledikten sonra havalandırma ayarını kontrol et.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Tozu tekrar havalandırma.',
          aciklama: 'Yüzeyleri hafif nemli bezle sil. Kuru süpürme havaya yeniden toz kaldırır. Temizlik sırasında çocukları uzak tut.',
        },
        {
          ikon: 'car',
          baslik: 'Aracı hareket etmeden kontrol et.',
          aciklama: 'Park alanında ön camı, aynaları ve farları temizle. Yola ancak ileriyi ve diğer araçları seçebiliyorsan katıl.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Devam eden belirtileri önemse.',
          aciklama: 'Öksürük, hırıltı veya göz rahatsızlığı geçmiyorsa sağlık desteği al. Şiddetli nefes darlığında 112’yi ara.',
        },
      ],
      guvenliIpuclari: ['Havayı kontrol et.', 'Nemli bez kullan.', 'Camları temizle.'],
      kacinilmasiGerekenler: ['Tozu üfleme.', 'Filtreyi silkeleme.', 'Belirtiyi geçiştirme.'],
      ozelDurum: {
        ikon: 'filter-outline',
        baslik: 'Filtreler tozla kaplandıysa',
        aciklama: 'Cihazı kapatıp üretici talimatına bak. Tek kullanımlık filtreyi yıkama. Filtreyi kapalı odada silkelemeden değiştir.',
      },
      kaynak: 'NSW Health • Queensland Health • Arizona DOT',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'gizli-buzlanma',
    kategori: 'doga-sartlari',
    ad: 'Gizli buzlanma',
    ikon: 'car-traction-control',
    oncesi: {
      baslik: 'Buzlanma Bekleniyorsa',
      ozet: 'Asfaltın üzerindeki ince buz tabakası zemini ıslakmış gibi gösterebilir. Kar yağmadan da buzlanma olabilir.',
      yapilacaklar: [
        {
          ikon: 'snowflake-thermometer',
          baslik: 'Gece sıcaklığını kontrol et.',
          aciklama: 'Yağıştan sonra sıcaklık donma noktasına yaklaşacaksa özellikle sabahın ilk saatleri için planını değiştir.',
        },
        {
          ikon: 'map-outline',
          baslik: 'Köprü ve üst geçitleri belirle.',
          aciklama: 'Alttan ve üstten soğuyan köprü yüzeyleri çevredeki yoldan önce donabilir. Mümkünse daha güvenli bir rota seç.',
        },
        {
          ikon: 'car',
          baslik: 'Lastik ve görüş kontrolü yap.',
          aciklama: 'Lastiklerin kış koşullarına uygunluğunu kontrol et. Cam, ayna ve farlardaki kar ve buzu hareket etmeden temizle.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Tabanı tutan ayakkabı giy.',
          aciklama: 'Düz ve kaygan tabanlardan kaçın. Ellerin denge için serbest kalacak biçimde eşyalarını sırt çantana koy.',
        },
        {
          ikon: 'alert-circle-outline',
          baslik: 'Kendine zaman bırak.',
          aciklama: 'Acele etmeyeceğin bir saatte çık. Yollar kapalıysa ya da yayalar için güvenli yol yoksa yolculuğu ertele.',
        },
      ],
      guvenliIpuclari: ['Tahmine bak.', 'Rotanı seç.', 'Ellerin serbest olsun.'],
      kacinilmasiGerekenler: ['Koşma.', 'Görünüşe güvenme.', 'Buzlu camla sürme.'],
      ozelDurum: {
        ikon: 'eye-outline',
        baslik: 'Islak mı, buz mu?',
        aciklama: 'Zemine bakarak her zaman ayıramazsın. Gölgede kalan virajlara, bina girişlerine ve otopark rampalarına gelmeden yavaşla.',
      },
      kaynak: 'MGM • NWS • Highway Code • Iowa State',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Yolda Gizli Buz Var',
      ozet: 'Tekerlekler veya ayakkabı tabanları aniden tutuş kaybedebilir. Hızını düşür ve ani hareketten kaçın.',
      yapilacaklar: [
        {
          ikon: 'car',
          baslik: 'Gazı yavaşça azalt.',
          aciklama: 'Öndeki araçla arayı aç. Buzda durma mesafesi kuru yola göre çok uzayabilir. Sert gaz ve fren hareketlerinden kaçın.',
        },
        {
          ikon: 'arrow-right-top',
          baslik: 'Virajdan önce yavaşla.',
          aciklama: 'Düz kısımda hızını kontrollü düşür. Direksiyonu yumuşak hareketlerle çevir. Ani şerit değişikliği yapma.',
        },
        {
          ikon: 'speedometer',
          baslik: 'Yol tutuşu azalırsa sakin kal.',
          aciklama: 'Hızlanmayı bırak. Aracı toparlamak için direksiyonu birden kırma. Takip mesafeni artırıp güvenli durak ara.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Yaya olarak küçük adımlar at.',
          aciklama: 'Ayaklarını hafifçe aç. Ağırlığını yere basan ayağının üzerinde tut. Telefonu kaldır ve ellerini cebinden çıkar.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Basamaklarda korkuluğu tut.',
          aciklama: 'Önce ayağının sağlam bastığından emin ol. Araçtan inerken kapı kenarından destek al ve zemin uygunsa ayağa kalk.',
        },
      ],
      guvenliIpuclari: ['Mesafeyi aç.', 'Küçük adım at.', 'Korkuluğu tut.'],
      kacinilmasiGerekenler: ['Ani fren yapma.', 'Sollamaya çalışma.', 'Ellerini cebine koyma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Yokuş tamamen buz tuttuysa',
        aciklama: 'Düşerek trafiğe kayabileceğin bir zemini geçmeye çalışma. Temizlenmiş yolu kullan. Güvenli yerden ilgili ekiplere konum bildir.',
      },
      kaynak: 'MGM • NWS • Highway Code • Iowa State',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Buzlu Kesimi Geçince',
      ozet: 'Tek bir kuru yol parçası buzlanmanın bittiği anlamına gelmez. Düşme yaşandıysa önce yaralanmayı değerlendir.',
      yapilacaklar: [
        {
          ikon: 'map-marker-outline',
          baslik: 'Riskli noktayı bildir.',
          aciklama: 'Güvenli bir yerde durup yol veya belediye ekiplerine mevkiyi, gidiş yönünü ve buzlanan kesimi tarif et.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Diğer yüzeyleri de kontrol et.',
          aciklama: 'Güneş gören yol çözülse bile gölgede ve köprüde buz kalabilir. İlerideki araçların hareketlerini izle.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Düşen kişiyi hemen kaldırma.',
          aciklama: 'Araç trafiğinden korun. Şiddetli ağrı, şekil bozukluğu veya boyun yaralanması şüphesi varsa kişiyi oynatmadan 112’yi ara.',
        },
        {
          ikon: 'brain',
          baslik: 'Baş darbesinden sonra belirtileri izle.',
          aciklama: 'Uyandırılamama, nöbet, güçsüzlük veya konuşma bozukluğunda 112’yi ara. Baş darbesi sonrası kusmada acil değerlendirme al.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Yeniden donmayı önle.',
          aciklama: 'Girişteki birikintiyi güvenle temizlet. Kaygan kesim düzelene kadar insanları uyar ve alternatif geçişi göster.',
        },
      ],
      guvenliIpuclari: ['Konumu bildir.', 'Yaralanmaya bak.', 'Dönüşü planla.'],
      kacinilmasiGerekenler: ['Yaralıyı çekiştirme.', 'Hemen hızlanma.', 'Riski unutma.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Akşam sıcaklık yeniden düşerse',
        aciklama: 'Gündüz eriyen karın suyu tekrar donabilir. Dönüş yolunu sabahki koşullara göre değil, son yol ve hava bilgisine göre seç.',
      },
      kaynak: 'MGM • NWS • Highway Code • Iowa State',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'asiri-sicak',
    kategori: 'doga-sartlari',
    ad: 'Aşırı sıcak',
    ikon: 'sun-thermometer-outline',
    oncesi: {
      baslik: 'Aşırı Sıcaktan Önce',
      ozet: 'Birkaç gün süren sıcaklarda serin bir yer, güvenli içme suyu ve düzenli haberleşme planla.',
      yapilacaklar: [
        {
          ikon: 'white-balance-sunny',
          baslik: 'Günün programını değiştir.',
          aciklama: 'Açık hava işlerini ve sporu daha serin saatlere al. Ağır efor için serin bir yer ve sık dinlenme molaları planla.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Serin bir oda belirle.',
          aciklama: 'Güneş alan camlara perde çek. Dışarısı içeriden serin olduğunda evi havalandır. Yakında serin bir bina bul.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Yanına içme suyu al.',
          aciklama: 'Susamayı beklemeden su içebileceğin bir düzen kur. Doktorun sıvı kısıtladıysa sana önerilen miktarı sor.',
        },
        {
          ikon: 'tshirt-crew-outline',
          baslik: 'Giysini havaya göre seç.',
          aciklama: 'Hafif, bol ve açık renkli giysi ile geniş kenarlı şapka hazırla. Dışarıda güneşten korunmayı planla.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Yakınlarınla kontrol saati belirle.',
          aciklama: 'Tek yaşayan yaşlılarla ve kronik hastalığı olanlarla haberleş. Bebeklerin bulunduğu odanın sıcaklığını kontrol et.',
        },
      ],
      guvenliIpuclari: ['Su bulundur.', 'Serin yer belirle.', 'Molaları önceden planla.'],
      kacinilmasiGerekenler: ['Öğlen ağır spor yapma.', 'İlacını kendin kesme.', 'Araçta çocuk bırakma.'],
      ozelDurum: {
        ikon: 'pill',
        baslik: 'Düzenli ilaç kullanıyorsan',
        aciklama: 'Bazı ilaçlar sıcağa dayanmayı etkileyebilir. Saklama koşullarını kontrol et. Dozu kendin değiştirmeden doktoruna veya eczacına danış.',
      },
      kaynak: 'Sağlık Bakanlığı • Dünya Sağlık Örgütü • CDC',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Aşırı Sıcak Var',
      ozet: 'Baş dönmesi, yoğun terleme veya halsizlikte eforu durdur. Bilinç bulanıklığı veya bayılma varsa hemen 112’yi ara.',
      yapilacaklar: [
        {
          ikon: 'sun-thermometer-outline',
          baslik: 'Sıcak çarpmasını ayırt et.',
          aciklama: 'Çok sıcak vücutla birlikte kafa karışıklığı, anlamsız konuşma, nöbet veya bayılma acildir. Kişi hâlâ terliyor olabilir.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Sıcak çarpması şüphesinde 112’yi ara.',
          aciklama: 'Birinden yardım çağırmasını iste. Yalnızsan telefonu hoparlöre al. Ateş ölçmek için bekleme.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Hemen soğutmaya başla.',
          aciklama: 'Kişiyi serin bir yere al. Fazla giysileri çıkar. Cildini serin suyla ıslat ve hava akımı sağla. Yardım gelene kadar sürdür.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Su içmenin güvenli olduğundan emin ol.',
          aciklama: 'Hafif bitkinlikte kişi tamamen uyanık ve rahat yutuyorsa küçük yudumlarla su içebilir. Sıcak çarpmasında ağızdan bir şey verme.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Solunumu izle.',
          aciklama: 'Kişiyi yalnız bırakma. Tepki vermiyor ve normal solumuyorsa 112’nin yönlendirmesiyle temel yaşam desteğine başla.',
        },
      ],
      guvenliIpuclari: ['Serin yere geç.', 'Soğutmayı geciktirme.', 'Solunumu takip et.'],
      kacinilmasiGerekenler: ['Baygın kişiye su verme.', 'Terliyorsa iyi sanma.', 'Tek başına bırakma.'],
      ozelDurum: {
        ikon: 'car',
        baslik: 'Park edilmiş araçta biri kaldıysa',
        aciklama: 'Cam aralığı aracı güvenli tutmaz. Çıkamayan bir çocuk veya yetişkin görürsen hemen 112’yi ara. Konumu ve aracın ayırt edici bilgilerini söyle.',
      },
      kaynak: 'Sağlık Bakanlığı • Dünya Sağlık Örgütü • CDC',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Sıcaktan Etkilendikten Sonra',
      ozet: 'Şikâyetler hafiflese bile dinlen. Bilinç değişikliği, bayılma veya nöbet olduysa acil değerlendirme gerekir.',
      yapilacaklar: [
        {
          ikon: 'sofa-outline',
          baslik: 'Serin bir ortamda kal.',
          aciklama: 'Sıcak yere veya egzersize hemen dönme. Bir yakının belirtilerini takip etsin.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Hafif bitkinlikte sıvı kaybını gider.',
          aciklama: 'Tamamen uyanıksan ve kusmuyorsan suyu azar azar iç. Sıvı kısıtlaman varsa doktorunun planına uy.',
        },
        {
          ikon: 'cancel',
          baslik: 'İyileşmeyi takip et.',
          aciklama: 'Kusma başlarsa, durum kötüleşirse veya yakınmalar sürerse tıbbi yardım al. Kafa karışıklığı gelişirse 112’yi ara.',
        },
        {
          ikon: 'hospital-building',
          baslik: 'Ağır belirtileri önemse.',
          aciklama: 'Sıcak çarpmasından sonra kendini iyi hissetsen bile sağlık ekibinin değerlendirmesini bekle. Tek başına araç kullanma.',
        },
        {
          ikon: 'calendar-month-outline',
          baslik: 'Ertesi günün planını değiştir.',
          aciklama: 'Yeni sıcaklık uyarılarını kontrol et. Ağır işe ve spora dönüşü sağlık durumuna göre planla.',
        },
      ],
      guvenliIpuclari: ['Serin yerde dinlen.', 'Yakınınla haberleş.', 'Belirtileri takip et.'],
      kacinilmasiGerekenler: ['Spora hemen dönme.', 'Kusarken suyu zorlama.', 'Bayılmayı önemsiz sayma.'],
      ozelDurum: {
        ikon: 'account-group-outline',
        baslik: 'Yalnız yaşayan yakınların varsa',
        aciklama: 'Onları gün içinde tekrar ara. Sorulara alışılmadık cevap veren, zor uyandırılan veya bayılan bir kişi için 112’den yardım iste.',
      },
      kaynak: 'Sağlık Bakanlığı • Dünya Sağlık Örgütü • CDC',
      kontrolEdilecek: true,
    },
  },
];

// doga-sartlari.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = {
  'kene-tutunmasi': {
    baslik: 'Kene Riski Olan Yere Gitmeden',
    ozet: 'Kırım Kongo Kanamalı Ateşi bazı kenelerle bulaşabilir. Çalılık, tarla ve otlaklarda teması azaltıp dönüşte vücudunu kontrol et.',
    yapilacaklar: [
      {
        ikon: 'tshirt-crew-outline',
        baslik: 'Vücudu örten kıyafet seç.',
        aciklama: 'Açık renkli uzun kollu üst ve uzun pantolon giy. Paçaları çorabın içine al. Kapalı ayakkabı kullan.',
      },
      {
        ikon: 'map-marker-path',
        baslik: 'Yürüyüş hattını seç.',
        aciklama: 'Uzun ot ve çalılara sürtünmekten kaçın. Piknikte doğrudan çime oturmak yerine açık renkli bir örtü ser.',
      },
      {
        ikon: 'bag-personal-outline',
        baslik: 'Kontrol için küçük bir set hazırla.',
        aciklama: 'İnce uçlu cımbız, eldiven, ayna ve iyi bir ışık bulundur. Çıplak elle kene tutmamayı çocuklara da anlat.',
      },
      {
        ikon: 'eye-outline',
        baslik: 'Dönüşte tüm vücudu tara.',
        aciklama: 'Kulak arkası, saç dipleri, koltuk altı, kasık, göbek çevresi ve diz arkalarını kontrol et. Çocukları bir yetişkin kontrol etsin.',
      },
      {
        ikon: 'hand-back-right-outline',
        baslik: 'Hayvan temasında eldiven kullan.',
        aciklama: 'Hayvanların üzerindeki keneyi çıplak elle ezme. Hayvan kanı ve diğer vücut sıvılarıyla korumasız temastan kaçın.',
      },
    ],
    guvenliIpuclari: ['Paçayı çoraba al.', 'Açık renk giy.', 'Dönüşte kontrol et.'],
    kacinilmasiGerekenler: ['Çime doğrudan oturma.', 'Keneyi ezme.', 'Kontrolü erteleme.'],
    ozelDurum: {
      ikon: 'alert-circle-outline',
      baslik: 'Kene tutunmuşsa',
      aciklama: 'Kenenin kendiliğinden bırakmasını bekleme. Gecikmeden uygun araçla çıkar. Güvenle çıkaramıyorsan en yakın sağlık kuruluşuna git.',
    },
    kaynak: 'Sağlık Bakanlığı • CDC',
    kontrolEdilecek: true,
  },
  'yilan-isirigi': {
    baslik: 'Yılanlarla Karşılaşmadan Önce',
    ozet: 'Yılanı sıkıştırmak veya yakalamaya çalışmak ısırılma riskini artırır. Özellikle uzun ot ve taşlıkta nereye bastığını gör.',
    yapilacaklar: [
      {
        ikon: 'shoe-print',
        baslik: 'Ayağını ve bacağını koru.',
        aciklama: 'Arazide kapalı sağlam bot ve uzun pantolon giy. Gece yürürken önündeki zemini fenerle aydınlat.',
      },
      {
        ikon: 'hand-back-right-outline',
        baslik: 'Görmediğin boşluğa elini sokma.',
        aciklama: 'Taş altı, odun yığını ve duvar aralıklarını çıplak elle yoklama. Bahçe temizliğinde uygun koruyucu donanım kullan.',
      },
      {
        ikon: 'tent',
        baslik: 'Kamp çevresini kontrol et.',
        aciklama: 'Çadır girişini kapalı tut. Dışarıda kalan ayakkabı ve eşyaları kullanmadan önce elini içine sokmadan kontrol et.',
      },
      {
        ikon: 'arrow-left-right',
        baslik: 'Karşılaşınca yol ver.',
        aciklama: 'Yılanı fark ettiğinde dur. Sakin biçimde geri çekil ve kaçış yolunu açık bırak. Yakından fotoğraf için peşine düşme.',
      },
      {
        ikon: 'map-marker-outline',
        baslik: 'Yardım yolunu öğren.',
        aciklama: 'Telefon çekmeyen arazide grup hâlinde hareket et. En yakın taşıt yolunu ve ambulansa tarif edebileceğin noktayı belirle.',
      },
    ],
    guvenliIpuclari: ['Bot giy.', 'Fener kullan.', 'Yılana yol ver.'],
    kacinilmasiGerekenler: ['Elini oyuğa sokma.', 'Yılanı yakalama.', 'Üzerine basma.'],
    ozelDurum: {
      ikon: 'account-group-outline',
      baslik: 'Çocuklarla önceden konuş',
      aciklama: 'Hareketsiz veya ölü görünen yılanlara bile dokunmamalarını anlat. Bir yılan gördüklerinde uzaklaşıp yetişkine haber vermelerini iste.',
    },
    kaynak: 'Sağlık Bakanlığı • DSÖ • CDC • NHS',
    kontrolEdilecek: true,
  },
  'orman-yangini': {
    baslik: 'Orman Yangınından Önce',
    ozet: 'Orman yakınında yaşıyor veya kamp yapıyorsan tehlike büyümeden ayrılabileceğin iki yolu öğren.',
    yapilacaklar: [
      {
        ikon: 'map-outline',
        baslik: 'Çıkışları haritada işaretle.',
        aciklama: 'Bir yol duman veya trafik yüzünden kapanırsa kullanabileceğin ikinci yolu belirle. Haritayı çevrimdışı kaydet.',
      },
      {
        ikon: 'pine-tree',
        baslik: 'Yangın riskini azalt.',
        aciklama: 'Giriş yasaklarına uy. Kuru otları ve yaprakları bina çevresinden uzaklaştır. Sıcak araçları kuru ot üzerine park etme.',
      },
      {
        ikon: 'bag-personal-outline',
        baslik: 'Çıkış çantasını hazırla.',
        aciklama: 'İlaç, su, kimlik, telefon, şarj aleti ve yedek anahtarı bir arada tut. Hayvanların tasmasını veya kutusunu hazır et.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Kimin desteğe ihtiyacı olduğunu belirle.',
        aciklama: 'Ulaşım desteği gereken komşularla önceden konuş. Ailenle riskli bölgenin dışında buluşacağın bir yer seç.',
      },
      {
        ikon: 'broadcast',
        baslik: 'Yerel duyurulara erişim sağla.',
        aciklama: 'OGM, valilik ve AFAD açıklamalarını takip et. Telefon çekmezse kullanmak üzere pilli radyo bulundur.',
      },
    ],
    guvenliIpuclari: ['İkinci yol belirle.', 'Yakıtı önceden kontrol et.', 'Hazır çantayı yakın tut.'],
    kacinilmasiGerekenler: ['Yasak bölgeye girme.', 'Ateş yakma.', 'İzmarit atma.'],
    ozelDurum: {
      ikon: 'phone-in-talk-outline',
      baslik: 'Uzaktan duman veya alev görürsen',
      aciklama: 'Ateşe yaklaşmadan 112’ye bildir. En yakın yerleşim, yol veya sabit işareti ve dumanın yönünü tarif et. Konum bulmak için ihbarı geciktirme.',
    },
    kaynak: 'OGM • CAL FIRE • Teksas Orman Servisi • CDC',
    kontrolEdilecek: true,
  },
};

export default yeniSenaryolar;
