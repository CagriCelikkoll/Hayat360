// Bu dosya "dogal-afetler" kategorisine sonradan eklenen içerikleri tutar.
// betikler/konulari-aktar.mjs, referans/yeni-konular/yeni-konular.json dosyasından aktardı.
// Hepsi kontrolEdilecek: true; uzman onaylayınca false yapılır (KONTROL_LISTESI.md).

// Üç sekmesi de olan yeni senaryolar
const yeniSenaryolar = [
  {
    id: 'kanyonda-ani-sel',
    kategori: 'dogal-afetler',
    ad: 'Kanyonda ani sel',
    ikon: 'waterfall',
    oncesi: {
      baslik: 'Kanyona Girmeden Önce',
      ozet: 'Bulunduğun yerde güneş olsa bile yukarı havzadaki yağmur dar bir kanyonu dakikalar içinde suyla doldurabilir.',
      yapilacaklar: [
        {
          ikon: 'weather-pouring',
          baslik: 'Sadece girişteki havaya bakma.',
          aciklama: 'Dereyi besleyen dağlar için de yağış tahminini incele. Sağanak veya ani sel riski varsa kanyona girmeyi ertele.',
        },
        {
          ikon: 'map-outline',
          baslik: 'Çıkış noktalarını önceden bul.',
          aciklama: 'Haritada dar boğazları, su yatağından yükseğe çıkan patikaları ve geri dönülebilecek son noktayı belirle.',
        },
        {
          ikon: 'cancel',
          baslik: 'Kapalı parkura girme.',
          aciklama: 'Girişteki uyarıları ve görevlinin bilgisini kontrol et. Yatağın kuru olması ileride güvenli geçiş olduğunu göstermez.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Güzergâhını bir yakınına bırak.',
          aciklama: 'Giriş yerini, grup büyüklüğünü ve dönüş saatini paylaş. Gecikirsen kimden yardım isteneceğini konuş.',
        },
        {
          ikon: 'bag-personal-outline',
          baslik: 'İletişim kesintisine hazırlan.',
          aciklama: 'Haritayı çevrimdışı kaydet. Düdük, fener, su ve kuru giysi taşı. Dar vadide telefon çekmeyebilir.',
        },
      ],
      guvenliIpuclari: ['Havzayı kontrol et.', 'Çıkışı öğren.', 'Rotanı paylaş.'],
      kacinilmasiGerekenler: ['Uyarıyı aşma.', 'Yatağa kamp kurma.', 'Sadece telefona güvenme.'],
      ozelDurum: {
        ikon: 'waves',
        baslik: 'Yukarıdan gelen ilk işaretler',
        aciklama: 'Suyun bulanması, hızlanması, dal ve çöp taşıması ya da uğultu duyulması yaklaşan seli gösterebilir. Tek işaret bile yükselmek için yeterlidir.',
      },
      kaynak: 'ABD Ulusal Park Servisi • AFAD • MGM',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Kanyonda Su Yükseliyor',
      ozet: 'Hemen dere yatağından çık. Akıntının ulaşamayacağı daha yüksek ve sağlam bir noktaya ilerle.',
      yapilacaklar: [
        {
          ikon: 'image-filter-hdr',
          baslik: 'Önce yükseğe çık.',
          aciklama: 'Yakınındaki güvenli yamaç veya çıkış patikasını kullan. Kanyonun sonuna doğru koşarak suyu geride bırakmaya çalışma.',
        },
        {
          ikon: 'bullhorn-outline',
          baslik: 'Grubu kısaca uyar.',
          aciklama: 'Suya yakın kişileri seslenerek uyar. Çanta veya ekipman toplamak için durma. Herkesi aynı dar geçide yığma.',
        },
        {
          ikon: 'cancel',
          baslik: 'Karşıya geçmeye çalışma.',
          aciklama: 'Su sığ görünse bile altında oyuklar olabilir. Sürüklenen ağaç gövdeleri ve kayalar ağır yaralanmaya yol açabilir.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Güvenli yerden 112’yi ara.',
          aciklama: 'Kanyonun adını, giriş yönünü, son işareti, koordinatını ve kaç kişi olduğunuzu söyle. Çıkış kapanmışsa belirt.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Yüksekte kal.',
          aciklama: 'Güvenli bir yüksekliğe ulaştıysan ilk dalga geçince inme. Yeni su dalgaları gelebilir. Görevlilerin talimatını bekle.',
        },
      ],
      guvenliIpuclari: ['Yükseğe çık.', 'Grubu uyar.', 'Konumunu bildir.'],
      kacinilmasiGerekenler: ['Akıntıya girme.', 'Çantaya dönme.', 'Su boyunca koşma.'],
      ozelDurum: {
        ikon: 'lifebuoy',
        baslik: 'Bir kişi akıntıya kapıldıysa',
        aciklama: 'Suya girme. Kişiyi gözünle takip et. En son görüldüğü noktayı ve sürüklendiği yönü 112’ye bildir. Kendini riske atmadan yüzen bir destek at.',
      },
      kaynak: 'ABD Ulusal Park Servisi • AFAD • MGM',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Kanyonda Selden Sonra',
      ozet: 'Suyun çekilmesi patikanın sağlam kaldığını göstermez. Yüksek noktadan güvenli bir çıkış doğrulanana kadar bekle.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Herkesi yeniden say.',
          aciklama: 'Eksik kişilerin adını, son konumunu ve kıyafetini kaydet. Aramak için tekrar su yatağına inme.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Soğuk ve yaralanmayı değerlendir.',
          aciklama: 'Islanan kişiyi rüzgârdan koru. Nefes almakta zorlanan veya su altında nefessiz kalan kişi için 112’den yardım iste.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Zemini uzaktan incele.',
          aciklama: 'Patikanın kenarı oyulmuş, geçiş köprüsü hasarlı veya kayalar gevşemiş olabilir. Güvenliği sınamak için kenara basma.',
        },
        {
          ikon: 'navigation-variant-outline',
          baslik: 'Güvenli rotayı doğrula.',
          aciklama: 'Çıkış hâlâ suyla kesiliyorsa ekipleri bekle. Konum değiştirmen gerekirse yeni yerini kurtarma ekibine bildir.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Arama ekibine son durumu ilet.',
          aciklama: 'Dışarı çıktığınızda sizi bekleyen kişiye haber ver. Başlatılmış bir arama varsa tüm grubun durumunu ekibe açıkla.',
        },
      ],
      guvenliIpuclari: ['Sayım yap.', 'Kuru kal.', 'Çıkışı doğrula.'],
      kacinilmasiGerekenler: ['Dere suyunu içme.', 'Kenarları deneme.', 'Tek başına ayrılma.'],
      ozelDurum: {
        ikon: 'water-outline',
        baslik: 'İçme suyun bittiyse',
        aciklama: 'Sel suyu ve yakındaki bulanık kaynaklar mikrop veya kimyasal taşıyabilir. Bu suyu içme. Su ihtiyacını kurtarma ekibine bildir.',
      },
      kaynak: 'ABD Ulusal Park Servisi • AFAD • MGM',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'yangin-sonrasi-camur-akmasi',
    kategori: 'dogal-afetler',
    ad: 'Yangın sonrası çamur akması',
    ikon: 'landslide',
    oncesi: {
      baslik: 'Yangın Sonrası Yağmur Riski',
      ozet: 'Yanmış yamaçlarda kısa bir sağanak bile kül, toprak, kaya ve ağaç parçalarını hızla vadiye taşıyabilir.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Yanmış yamacın altını kontrol et.',
          aciklama: 'Evin veya yolun yanmış bir vadiye, dere yatağına ya da vadinin ovaya açıldığı yere yakınsa yerel risk haritasına bak.',
        },
        {
          ikon: 'weather-pouring',
          baslik: 'İlk yağmuru beklemeden hazırlan.',
          aciklama: 'Havzanın üst kesimi için sağanak ve sel uyarılarını izle. Evin önüne henüz yağmur düşmemiş olabilir.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Vadiden uzak bir rota seç.',
          aciklama: 'Dereyi veya alçak bir köprüyü geçmeden yüksek zemine ulaşabileceğin yolu dene. İkinci bir çıkış belirle.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Erken çıkış planı yap.',
          aciklama: 'Çocuklar, hareket desteği gereken yakınlar ve evcil hayvanlarla birlikte nereye gideceğinizi belirle.',
        },
        {
          ikon: 'bell-ring-outline',
          baslik: 'Uyarı gelince erken ayrıl.',
          aciklama: 'Riskli bölgede kuvvetli yağış bekleniyorsa tahliye planını sağanak başlamadan uygula. Akışı görmeyi bekleme.',
        },
      ],
      guvenliIpuclari: ['Vadiden uzaklaş.', 'İki yol belirle.', 'Erken çık.'],
      kacinilmasiGerekenler: ['Yağmuru bekleme.', 'Dere ağzında durma.', 'Yangın bitti diye unutma.'],
      ozelDurum: {
        ikon: 'fire',
        baslik: 'Yangın aylar önce söndüyse',
        aciklama: 'Bitki örtüsü ve toprağın suyu tutma gücü hemen düzelmez. Sonraki yağış dönemlerinde de bölgeye ilişkin resmî uyarıları takip et.',
      },
      kaynak: 'USGS • CDC • AFAD',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Çamur ve Kaya Akıyor',
      ozet: 'Uğultu, çatırdama veya çamurlu suyun aniden yükselmesi tehlike işaretidir. Akış yolundan uzaklaşıp yükseğe çık.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Akış yolundan yana açıl.',
          aciklama: 'Güvenli bir yol varsa vadi tabanından yan taraftaki yüksek ve sağlam zemine çık. Akıştan aynı yönde koşarak kaçmaya çalışma.',
        },
        {
          ikon: 'cancel',
          baslik: 'Çamurlu yolu geçme.',
          aciklama: 'Su ve çamurun altında büyük kayalar veya yıkılmış yol olabilir. Araçla dahi akışın önünden geçmeye çalışma.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Dışarı çıkamıyorsan yüksel.',
          aciklama: 'Çıkış akışla kapanmışsa güvenle ulaşabildiğin en yüksek bölüme geç. Akışa bakan pencerelerden uzaklaş.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: '112’ye durumu tarif et.',
          aciklama: 'Mahalle veya yol adını, yamaçtan gelen malzemeyi ve mahsur kalan kişileri bildir. Güvenli konumunu tarif et.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Yeni dalgalara hazırlıklı ol.',
          aciklama: 'Kısa bir sessizlik, arkadan başka kaya ve çamur gelmeyeceği anlamına gelmez. Yatak ve köprülerden uzak dur.',
        },
      ],
      guvenliIpuclari: ['Yana ve yukarı çık.', 'Camdan uzaklaş.', 'Konumu bildir.'],
      kacinilmasiGerekenler: ['Akışı kesmeye çalışma.', 'Köprüde durma.', 'Çamura araçla girme.'],
      ozelDurum: {
        ikon: 'car',
        baslik: 'Arabayla yaklaşırken fark edersen',
        aciklama: 'Yoldan geçen çamuru aşmaya çalışma. Mümkünse akış yoluna girmeden geri dön. Güvenli bir yerde durup başka sürücüleri uzaktan uyar.',
      },
      kaynak: 'USGS • CDC • AFAD',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Çamur Akması Durunca',
      ozet: 'Yamaçta yeni kopmalar ve tıkanan derede ani su boşalması olabilir. Dönüş için ekiplerden onay bekle.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Yağış uyarılarını izlemeyi sürdür.',
          aciklama: 'Aynı vadide yeni akış oluşabilir. Tahliye edilen alanın hangi bölümlerinin açıldığını kontrol et.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Kayıp kişileri bildir.',
          aciklama: 'Kişinin en son görüldüğü yeri ekiplere tarif et. Hareket eden çamur veya kaya yığınına girip arama yapma.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Hasarlı hatlardan uzak dur.',
          aciklama: 'Kopuk kablo, gaz kokusu veya yerinden çıkmış boru varsa güvenli mesafeden bildir. Islak zeminde panoya dokunma.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Yapıyı kontrol ettir.',
          aciklama: 'Temel çevresinde oyulma, kaymış duvar veya çatı eğilmesi varsa binaya girme. Uzman incelemesi iste.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Temizlik için izin bekle.',
          aciklama: 'Kül ve çamurlu su cildi tahriş edebilir. Güvenli olduğu bildirildiğinde çizme ve eldiven kullan. Çocukları uzak tut.',
        },
      ],
      guvenliIpuclari: ['İzni bekle.', 'Hasarı bildir.', 'Uyarıları izle.'],
      kacinilmasiGerekenler: ['Yığına çıkma.', 'Boruya dokunma.', 'Tıkanıklığı açma.'],
      ozelDurum: {
        ikon: 'waves',
        baslik: 'Derenin akışı birden azaldıysa',
        aciklama: 'Yukarıdaki birikinti suyu geçici olarak tutuyor olabilir. Tıkanıklığı kendi başına açma. Dere yatağından uzaklaşıp yetkililere haber ver.',
      },
      kaynak: 'USGS • CDC • AFAD',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'catida-kar-yuku',
    kategori: 'dogal-afetler',
    ad: 'Çatıda kar yükü',
    ikon: 'home-roof',
    oncesi: {
      baslik: 'Çatıda Kar Birikmeden Önce',
      ozet: 'Islak kar kuru kara göre daha ağırdır. Özellikle düz ve az eğimli çatılarda yalnızca karın yüksekliğine bakmak yanıltıcıdır.',
      yapilacaklar: [
        {
          ikon: 'home-outline',
          baslik: 'Çatıyı kıştan önce kontrol ettir.',
          aciklama: 'Eski hasar, sızıntı veya sarkma varsa bina yönetimine bildir. Çatının yük kapasitesini uzman değerlendirsin.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Su tahliyesini açık tut.',
          aciklama: 'Oluk ve giderlerin bakımını kar yağmadan yaptır. Karın üzerine yağmur yağması yükü daha da artırabilir.',
        },
        {
          ikon: 'door-open',
          baslik: 'Alternatif çıkışı belirle.',
          aciklama: 'Bir kapının önü karla kapanırsa hangi güvenli çıkışı kullanacağını öğren. Buluşma noktasını saçaklardan uzağa seç.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Hangi belirtileri arayacağını öğren.',
          aciklama: 'Tavan çizgisindeki yeni eğilme, kendiliğinden sıkışan kapılar ve çatırdama çatıya fazla yük bindiğini gösterebilir.',
        },
        {
          ikon: 'hard-hat',
          baslik: 'Kar temizliğini uzmana bırak.',
          aciklama: 'Uygun ekipman ve düşmeye karşı koruma gerektiren iş için önceden yetkili ekip bul. Çatıya merdivenle kendin çıkma.',
        },
      ],
      guvenliIpuclari: ['Bakımı yaptır.', 'Giderleri kontrol ettir.', 'Çıkışları öğren.'],
      kacinilmasiGerekenler: ['Yükü gözle hesaplama.', 'Çatıya tırmanma.', 'Saçak altında bekleme.'],
      ozelDurum: {
        ikon: 'office-building-outline',
        baslik: 'Spor salonu ve geniş depolarda',
        aciklama: 'Geniş açıklıklı çatılarda birikme her yerde eşit olmayabilir. Tavanın bir bölümü değiştiğinde bina sorumlusuna hemen haber ver.',
      },
      kaynak: 'Massachusetts Acil Durum Yönetimi • FEMA • OSHA',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Çatı Sarkıyor veya Çatırdıyor',
      ozet: 'Karın ağırlığı altında çatıda yeni sarkma ya da güçlü çatırdama fark edersen incelemeye çalışma. Güvenle dışarı çık.',
      yapilacaklar: [
        {
          ikon: 'bullhorn-outline',
          baslik: 'İçeridekileri uyar.',
          aciklama: 'Gördüğün işareti kısaca söyle. Tavana yaklaşmadan insanları tehlikeli bölümden uzaklaştır.',
        },
        {
          ikon: 'door-open',
          baslik: 'Güvenli çıkışı kullan.',
          aciklama: 'Hasarlı tavanın altından geçmeyen bir güzergâh seç. Çatı katına çıkma. Eşya toplamak için oyalanma.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Binadan uzak bir noktaya geç.',
          aciklama: 'Saçaktan kopan buz veya kayan kar girişin önüne düşebilir. Dış duvar ve sundurmadan uzak açık bir yerde buluş.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: '112’ye acil çökme riskini bildir.',
          aciklama: 'Açık adresi, yapı türünü ve içeride kişi kalıp kalmadığını söyle. İtfaiye için bina girişini açık bırak.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Dışarıda sayım yap.',
          aciklama: 'Eksik kişilerin son görüldüğü bölümleri görevlilere anlat. Aramak için riskli yapıya geri dönme.',
        },
      ],
      guvenliIpuclari: ['Binayı boşalt.', 'Uzakta toplan.', '112’yi ara.'],
      kacinilmasiGerekenler: ['Tavanı yoklama.', 'Karı kendin atma.', 'Kapı önünde kalma.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Çıkışın önü kapandıysa',
        aciklama: 'Hasarlı bölümden uzaklaş. Mümkünse sağlam bir başka çıkış kullan. Çıkamıyorsan 112’ye kat, oda ve yakınındaki pencereyi tarif et.',
      },
      kaynak: 'Massachusetts Acil Durum Yönetimi • FEMA • OSHA',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Kar Yükü Tehlikesinden Sonra',
      ozet: 'Kar erimiş olsa da taşıyıcı parçalar hasar görmüş olabilir. İçeri girmeden önce yapının incelenmesini bekle.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Giriş sınırını koru.',
          aciklama: 'Kapalı bölüme kimsenin girmemesini sağla. Çocukları kar yığınlarının ve düşebilecek buzların uzağında tut.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Belirtileri ekiplere aktar.',
          aciklama: 'Sarkmanın yerini, ilk duyduğun sesi ve varsa su girişini anlat. Belgelemek için tekrar binaya yaklaşma.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Islanan tesisata dokunma.',
          aciklama: 'Tavandan elektrikli cihazlara veya panoya su akıyorsa uzak dur. Kullanım öncesi yetkili elektrikçi çağır.',
        },
        {
          ikon: 'hard-hat',
          baslik: 'Temizliği uzman planlasın.',
          aciklama: 'Karın sadece bir bölümünü kaldırmak yük dağılımını değiştirebilir. Sıralamayı ve güvenlik önlemlerini işi yapan ekip belirlesin.',
        },
        {
          ikon: 'weather-pouring',
          baslik: 'Yeni yağışa hazırlan.',
          aciklama: 'Yeniden kullanım izninden sonra onarım ve kontrol planını öğren. Erime, donma ve ek karın etkisini izlet.',
        },
      ],
      guvenliIpuclari: ['İncelemeyi bekle.', 'Sızıntıyı bildir.', 'Uyarıları izle.'],
      kacinilmasiGerekenler: ['Buzu kırmaya çıkma.', 'Islak prize dokunma.', 'Erken girme.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'İzin sonrasında yeni ses gelirse',
        aciklama: 'Önceki değerlendirmeye güvenip içeride kalma. Yeniden oluşan sarkma veya çatırdamada binayı güvenle terk edip 112’ye haber ver.',
      },
      kaynak: 'Massachusetts Acil Durum Yönetimi • FEMA • OSHA',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'zemin-sivilasmasi',
    kategori: 'dogal-afetler',
    ad: 'Zemin sıvılaşması',
    ikon: 'home-alert-outline',
    oncesi: {
      baslik: 'Zemin Sıvılaşması Riski',
      ozet: 'Deprem sırasında suya doygun gevşek zemin dayanımını kaybedebilir. Binalar oturabilir, eğilebilir ve altyapı hatları kırılabilir.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Mahallenin zemin bilgisini öğren.',
          aciklama: 'Belediyenin jeolojik etütlerini incele. Kıyı, dolgu alanı veya eski dere yatağında bulunmak tek başına kesin sonuç vermez.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Binaya özgü değerlendirme iste.',
          aciklama: 'Parselin zemin etüdünü ve yapının durumunu yetkin mühendislerle incele. Mahalle haritasıyla tek binaya güvenlik kararı verme.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'İki farklı çıkış planla.',
          aciklama: 'Köprü, sahil yolu veya dere kenarı kullanılamazsa toplanma alanına güvenle nasıl gidebileceğini düşün.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Ev içinde hazırlık yap.',
          aciklama: 'Devrilebilecek eşyaları sabitle. Sağlam masa yakınında korunma hareketini dene. Yatak yakınında ayakkabı ve fener tut.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Aileyle buluşma planı kur.',
          aciklama: 'Birbirinizi arayamazsanız nerede buluşacağınızı ve okulun teslim düzenini konuş. Hareket desteği gereken kişiyi plana kat.',
        },
      ],
      guvenliIpuclari: ['Zemin bilgisini al.', 'Çıkış planla.', 'Tatbikat yap.'],
      kacinilmasiGerekenler: ['Haritayla hüküm verme.', 'Tek yola güvenme.', 'Kıyıda buluşma.'],
      ozelDurum: {
        ikon: 'waves',
        baslik: 'Deniz kıyısında yaşıyorsan',
        aciklama: 'Deprem sonrası kıyıdan hızla uzaklaşman gerekebilir. Yükseğe çıkan en az iki yaya rotası seç. Kıyıdaki bir alanı tek buluşma yeri yapma.',
      },
      kaynak: 'AFAD • Environment Canterbury • Yeni Zelanda Sivil Savunma',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Depremde Zemin Çöküyor',
      ozet: 'Önce sarsıntıdan korun. Sarsıntı durduğunda yarıklara, kumlu su çıkan yerlere ve eğilen yapılara yaklaşma.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'İçeride Çök–Kapan–Tutun.',
          aciklama: 'Camdan ve devrilebilecek eşyalardan uzaklaş. Sağlam masa altında başını ve boynunu koru. Sarsıntı sürerken merdivene koşma.',
        },
        {
          ikon: 'pine-tree',
          baslik: 'Dışarıda açık yerde korun.',
          aciklama: 'Bina cephesi, direk, kıyı duvarı ve kablolardan uzak kal. Yerdeki yarığı veya çıkan suyu incelemek için yaklaşma.',
        },
        {
          ikon: 'door-open',
          baslik: 'Sarsıntı bitince yolu değerlendir.',
          aciklama: 'Güvenli çıkış varsa merdiveni kullanarak açık alana geç. Hasarlı çıkışı zorlama, asansör kullanma.',
        },
        {
          ikon: 'car',
          baslik: 'Çökmüş yolu geçmeye çalışma.',
          aciklama: 'Çatlak, yükselen rögar veya kum püskürmesi varsa çevresinden güvenle uzaklaş. Bozulmuş köprü bağlantısına araçla girme.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Su ve kabloya dikkat et.',
          aciklama: 'Islak zeminde kopmuş elektrik hattı tehlike yaratabilir. Uzak dur. İnsanlar tehlikedeyse güvenli yerden 112’yi ara.',
        },
      ],
      guvenliIpuclari: ['Başını koru.', 'Açık alana geç.', 'Sağlam yolu seç.'],
      kacinilmasiGerekenler: ['Yarığa yaklaşma.', 'Asansöre binme.', 'Suya basma.'],
      ozelDurum: {
        ikon: 'image-filter-hdr',
        baslik: 'Kıyıda kuvvetli deprem olduysa',
        aciklama: 'Sarsıntı biter bitmez güvenli bir yoldan kıyıdan uzaklaş ve yüksek yere çık. Zemin hasarını izlemek veya tsunami uyarısını beklemek için durma.',
      },
      kaynak: 'AFAD • Environment Canterbury • Yeni Zelanda Sivil Savunma',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Zemin Sıvılaşmasından Sonra',
      ozet: 'Bina ayakta görünse bile temel ve çevresindeki zemin yer değiştirmiş olabilir. Güvenliği yetkili inceleme belirler.',
      yapilacaklar: [
        {
          ikon: 'office-building-outline',
          baslik: 'Eğilen yapıya girme.',
          aciklama: 'Kapıların sıkışması, binanın yana yatması veya zeminin oturması gibi bulguları bildir. Eşya almak için giriş yapma.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Artçılara hazırlıklı ol.',
          aciklama: 'Yeni sarsıntıda yeniden korun. Açılmış çatlakların ve kıyıya doğru kaymış zeminin kenarından uzaklaş.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Yüzeye çıkan çamurdan korun.',
          aciklama: 'Kırılmış kanalizasyon hatları birikintiyi kirletmiş olabilir. Çocukları uzak tut. Temas eden deriyi güvenli su ve sabunla yıka.',
        },
        {
          ikon: 'wrench-outline',
          baslik: 'Altyapı kontrolü iste.',
          aciklama: 'Gaz kokusu, su kaçağı veya kopmuş kabloyu güvenli mesafeden bildir. Hatların yeniden kullanımını uzmanlara bırak.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Güzergâhı güncelle.',
          aciklama: 'Toplanma alanına giden yol hasarlıysa ekiplerin açtığı yolu izle. Ailene güvenli noktaya ulaştığını kısa mesajla bildir.',
        },
      ],
      guvenliIpuclari: ['İnceleme bekle.', 'Hasarı bildir.', 'Ellerini yıka.'],
      kacinilmasiGerekenler: ['Yapıya dönme.', 'Çamurda oynama.', 'Temeli kazma.'],
      ozelDurum: {
        ikon: 'clipboard-list-outline',
        baslik: 'Mühendislik incelemesinde',
        aciklama: 'Oturma, eğilme ve yerden kum çıkması gibi gözlemlerini aktar. Kendin temel çevresini kazma. Bina ve zemin birlikte incelenmeden dönüş yapma.',
      },
      kaynak: 'AFAD • Environment Canterbury • Yeni Zelanda Sivil Savunma',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'kiyi-taskini',
    kategori: 'dogal-afetler',
    ad: 'Kıyı taşkını',
    ikon: 'home-flood',
    oncesi: {
      baslik: 'Kıyı Taşkınından Önce',
      ozet: 'Fırtına deniz seviyesini yükseltebilir. Büyük dalgalar kıyı yolunu, limanı ve alçak sokakları su altında bırakabilir.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Yüksek bir buluşma yeri seç.',
          aciklama: 'Kıyıdan içeriye doğru yükselen iki yol belirle. Dere ağzı, alt geçit ve sahil yolu üzerinden kaçmayı planlama.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Deniz uyarılarını takip et.',
          aciklama: 'Meteorolojinin fırtına ve dalga tahminleriyle yerel tahliye duyurularını izle. Uyarı varsa sahil gezisini ertele.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Alçak girişleri değerlendir.',
          aciklama: 'Evin bodrumda veya zemin kattaysa nereye geçeceğini önceden belirle. Önemli belgeleri su geçirmez kılıfa koy.',
        },
        {
          ikon: 'car',
          baslik: 'Aracı önceden güvene al.',
          aciklama: 'Henüz su yükselmeden ve güzergâh açıkken kıyı otoparklarından uzaklaş. Su bastıktan sonra araç almaya dönme.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Erken çıkması gerekenleri belirle.',
          aciklama: 'Hareket desteği gereken kişiler için ulaşım ve refakat planla. Tahliye emri gelirse birlikte gecikmeden çık.',
        },
      ],
      guvenliIpuclari: ['Yüksek yer seç.', 'Tahliyeyi planla.', 'Uyarıyı izle.'],
      kacinilmasiGerekenler: ['İskelede bekleme.', 'Bodrumu seçme.', 'Sahile park etme.'],
      ozelDurum: {
        ikon: 'waves',
        baslik: 'Deniz duvarı varsa',
        aciklama: 'Dalgalar duvarı aşabilir ve kişileri denize sürükleyebilir. Fotoğraf çekmek için mendirek, iskele veya kayalık üzerinde bekleme.',
      },
      kaynak: 'Kanada Kamu Güvenliği • AFAD • HM Coastguard',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Deniz Kıyıyı Basıyor',
      ozet: 'Kıyıdan ve dere ağızlarından uzaklaş. Kuru ve açık bir rotadan daha yüksek bir yere çık.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Sahilden hemen ayrıl.',
          aciklama: 'Dalgaların en son ulaştığı çizgiyi güvenli sınır sayma. Bir sonraki dalga daha içeriye ulaşabilir.',
        },
        {
          ikon: 'navigation-variant-outline',
          baslik: 'Yukarı çıkan yolu kullan.',
          aciklama: 'Yerel tahliye işaretlerine uy. Alçak meydanlara ve suyu denize taşıyan kanallara doğru gitme.',
        },
        {
          ikon: 'car',
          baslik: 'Su kaplı yolda geri dön.',
          aciklama: 'Suyun altında yolun ne durumda olduğunu göremezsin. Taşkına araçla veya yürüyerek girme.',
        },
        {
          ikon: 'office-building-outline',
          baslik: 'Çıkış kesildiyse üst kata geç.',
          aciklama: 'Sağlam binada sudan uzak, dışarıya çıkışı olan yüksek bir yere geç. Çıkışı olmayan kapalı çatı arasına girme.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Mahsur kaldıysan 112’yi ara.',
          aciklama: 'Adresini, katı, kişi sayısını ve suyun hangi hızla yükseldiğini söyle. Görünür bir noktadan işaret ver.',
        },
      ],
      guvenliIpuclari: ['Yükseğe çık.', 'Kuru rota seç.', 'Konumunu bildir.'],
      kacinilmasiGerekenler: ['Suya girme.', 'Alt geçide inme.', 'Dalgayı izleme.'],
      ozelDurum: {
        ikon: 'lifebuoy',
        baslik: 'Dalga birini denize çektiyse',
        aciklama: '112’ye kişinin en son görüldüğü yeri söyle. Güvenli karadan can simidi atabiliyorsan at. Islak kayalıklara inme veya denize atlama.',
      },
      kaynak: 'Kanada Kamu Güvenliği • AFAD • HM Coastguard',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Kıyı Taşkınından Sonra',
      ozet: 'Suyun geri çekilmesi tek başına dönüş izni değildir. Yeni dalgalar gelebilir ve zeminin altı oyulmuş olabilir.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Resmî dönüş iznini bekle.',
          aciklama: 'Yollar, liman ve sahil farklı zamanlarda açılabilir. Gideceğin bölgeye ilişkin en son duyuruyu kontrol et.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Yol kenarından uzak dur.',
          aciklama: 'Kaldırım ve rıhtımın altı boşalmış olabilir. Çökme, açık rögar veya kırık korkuluk gördüğünde konumu bildir.',
        },
        {
          ikon: 'flash-outline',
          baslik: 'Islanmış elektrikten uzaklaş.',
          aciklama: 'Su basmış binada panoya veya prize dokunma. Enerji ve cihazlar yetkili uzman tarafından kontrol edilmeden kullanma.',
        },
        {
          ikon: 'cup-water',
          baslik: 'İçme suyu duyurusunu öğren.',
          aciklama: 'Kuyu veya depo suyuna deniz suyu karışmış olabilir. Güvenlik teyit edilene kadar güvenli ambalajlı su kullan.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Temizlikte cildini koru.',
          aciklama: 'Yetkililer girişe izin verdikten sonra çizme ve eldiven kullan. Taşkın suyuyla temas eden açık gıdaları tüketme.',
        },
      ],
      guvenliIpuclari: ['İzni bekle.', 'Tehlikeyi bildir.', 'Temiz su kullan.'],
      kacinilmasiGerekenler: ['Rıhtıma yaklaşma.', 'Prizlere dokunma.', 'Kuyu suyunu tatma.'],
      ozelDurum: {
        ikon: 'water-outline',
        baslik: 'Su tuzluysa',
        aciklama: 'Kaynatmak tuzu gidermez. Tadı normale dönse bile etkilenmiş kuyu veya depoyu kontrol ve uygun analiz yapılmadan içme suyu için kullanma.',
      },
      kaynak: 'Kanada Kamu Güvenliği • AFAD • HM Coastguard',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'kaya-dusmesi',
    kategori: 'dogal-afetler',
    ad: 'Kaya düşmesi',
    ikon: 'image-filter-hdr',
    oncesi: {
      baslik: 'Kayalık Alana Gitmeden',
      ozet: 'Kayalar çok az uyarıyla kopabilir. Hem uçurumun üst kenarı hem de kayalık yüzeyin dibi risklidir.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Açık parkuru seç.',
          aciklama: 'Güncel parkur durumunu ve giriş yasaklarını kontrol et. Kapanan yolu kısaltmak için bariyerlerin çevresinden geçme.',
        },
        {
          ikon: 'weather-pouring',
          baslik: 'Yağış sonrası dikkatli ol.',
          aciklama: 'Yağmur ve donma çözülme kayaları gevşetebilir. Hava açıkken de düşme olabileceğini hatırla.',
        },
        {
          ikon: 'image-filter-hdr',
          baslik: 'Uçurum kenarından uzak dur.',
          aciklama: 'Üstteki zemin sağlam görünse de altı oyulmuş olabilir. Fotoğraf için sınıra veya taş çıkıntısına ilerleme.',
        },
        {
          ikon: 'tent',
          baslik: 'Molayı dik duvar dibinde verme.',
          aciklama: 'Yamaçtan kopan taşlar geriye sıçrayabilir. Mola ve bekleme için dik yüzeylerden uzakta açık bir alan seç.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Grupta haberleşmeyi planla.',
          aciklama: 'Rota ve dönüş saatini bir yakınına bırak. Taş sesi duyanın herkesi yüksek sesle uyaracağını kararlaştır.',
        },
      ],
      guvenliIpuclari: ['Parkuru kontrol et.', 'Mesafeni koru.', 'Dönüş saatini bildir.'],
      kacinilmasiGerekenler: ['Kenara yaklaşma.', 'Dipte kamp kurma.', 'Yasağı aşma.'],
      ozelDurum: {
        ikon: 'eye-outline',
        baslik: 'Taze taş parçaları görürsen',
        aciklama: 'Patikada yeni kırılmış açık renkli taşlar veya yukarıdan düşen çakıl görürsen durumu incelemek için kayaya yaklaşma. Rotanı değiştir.',
      },
      kaynak: 'ABD Ulusal Park Servisi • HM Coastguard • NHS',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Yamaçtan Kaya Düşüyor',
      ozet: 'Açık alandaysan kaya yüzeyinden hızla uzaklaş. Hemen altındaysan başını koruyacak sağlam bir siper ara.',
      yapilacaklar: [
        {
          ikon: 'volume-high',
          baslik: 'Yakındakileri uyar.',
          aciklama: 'Yüksek sesle taş düştüğünü söyle. Fotoğraf veya video çekmek için hareketini geciktirme.',
        },
        {
          ikon: 'arrow-left-right',
          baslik: 'Düşme hattının dışına çık.',
          aciklama: 'Önünde güvenli çıkış varsa kayalık yüzeyden açık alana uzaklaş. Düşen parçaların altından geçmeye çalışma.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Tam altındaysan siper al.',
          aciklama: 'Kaçamıyorsan yakınındaki büyük ve sağlam bir kaya bloğunun arkasında korun. Başını ve enseni kollarınla ört.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Taşlar durunca uzaklaş.',
          aciklama: 'Güvenle çıkabiliyorsan kayalığın dibini hızla terk et. Yeni parçalar kopabilir.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Güvenli yerden 112’yi ara.',
          aciklama: 'Yaralı veya mahsur kalan varsa parkur adını, son levhayı ve kayaların düşmeye devam edip etmediğini bildir.',
        },
      ],
      guvenliIpuclari: ['Çevreni uyar.', 'Başını koru.', 'Yamaçtan uzaklaş.'],
      kacinilmasiGerekenler: ['Çekim yapma.', 'Duvar dibinde kalma.', 'Taş toplamaya dönme.'],
      ozelDurum: {
        ikon: 'car',
        baslik: 'Yoldaki kayaları fark edersen',
        aciklama: 'Güvenli mesafede ve trafiğin dışında dur. Kopan parçaları elle kaldırmak için yola çıkma. Yolun açıldığını yetkililerden doğrula.',
      },
      kaynak: 'ABD Ulusal Park Servisi • HM Coastguard • NHS',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Kaya Düşmesinden Sonra',
      ozet: 'İlk kopmanın ardından başka bloklar da düşebilir. Yaralıya yaklaşmadan önce bulunduğun yerin güvenliğini değerlendir.',
      yapilacaklar: [
        {
          ikon: 'account-group-outline',
          baslik: 'Gruptakileri say.',
          aciklama: 'Güvenli alanda eksik kişi olup olmadığını belirle. Son görüldüğü noktayı ve kıyafetini arama ekibine tarif et.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Geçişi uzaktan uyar.',
          aciklama: 'Yaklaşanları güvenli taraftan haberdar et. Park veya yol görevlilerine tehlikeli kesimin yerini bildir.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Yaralanmada yardım çağır.',
          aciklama: 'Güvenliyse yaralının tepkisini ve normal nefes alıp almadığını kontrol et. 112’ye bulguları aktar ve yönlendirmeyi izle.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Boyun ve sırtı koru.',
          aciklama: 'Yeni bir hayati tehlike yoksa ağır darbe alan kişiyi kaldırma veya yürütme. Taş altında sıkışanı çekiştirme.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Başka bir rota kullan.',
          aciklama: 'Patikada boşluk açılması güvenli geçiş anlamına gelmez. Yetkili ekip yolu kontrol edip açana kadar çevresinden dolaşma.',
        },
      ],
      guvenliIpuclari: ['Grubu say.', 'Yer tarifi ver.', 'Yolu yetkiliye bırak.'],
      kacinilmasiGerekenler: ['Taşı oynatma.', 'Yaralıyı yürütme.', 'Hatta geri dönme.'],
      ozelDurum: {
        ikon: 'brain',
        baslik: 'Başa taş çarptıysa',
        aciklama: 'Bilinç kaybı, nöbet, konuşma bozulması veya artan uyku hâlinde 112’yi ara. Kask sağlam görünse bile belirtileri önemse.',
      },
      kaynak: 'ABD Ulusal Park Servisi • HM Coastguard • NHS',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'obruk-ve-zemin-cokmesi',
    kategori: 'dogal-afetler',
    ad: 'Obruk ve zemin çökmesi',
    ikon: 'circle-expand',
    oncesi: {
      baslik: 'Zemin Çökmeden Önce',
      ozet: 'Yer altındaki bir boşluğun üstü aniden çökebilir. Her çatlak obruk anlamına gelmez, ancak hızla değişen zemin incelenmelidir.',
      yapilacaklar: [
        {
          ikon: 'map-outline',
          baslik: 'Bölgenin geçmişini öğren.',
          aciklama: 'Çevrede bilinen obrukları ve riskli alanları yerel idareden öğren. Uyarı levhalı araziden geçme.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Yeni çöküntülere dikkat et.',
          aciklama: 'Bahçe veya yolda beliren çanak biçimli çukurların büyüyüp büyümediğini güvenli uzaklıktan gözle.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Yapıdaki değişimleri bildir.',
          aciklama: 'Duvar ve döşemede yeni çatlaklar veya aniden sıkışan kapılar varsa bina yönetimine haber verip teknik inceleme iste.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Su kaçağını geciktirme.',
          aciklama: 'Yer altındaki boru kaçağı toprağı taşıyabilir. Beklenmedik su akışı ya da sürekli ıslaklık varsa su idaresine bildir.',
        },
        {
          ikon: 'map-marker-path',
          baslik: 'Çıkış ve buluşma noktası belirle.',
          aciklama: 'Şüpheli zeminden geçmeyen bir rota seç. Çocuklara çukur çevresinin oyun alanı olmadığını anlat.',
        },
      ],
      guvenliIpuclari: ['Değişimi bildir.', 'Kaçağı kontrol ettir.', 'Çıkışı planla.'],
      kacinilmasiGerekenler: ['Çukura inme.', 'Kenarını kazma.', 'İşareti görmezden gelme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Çatlak gözünün önünde büyüyorsa',
        aciklama: 'Ölçüm yapmak için bekleme. Güvenli çıkıştan uzaklaş, yakındakileri uyar ve insanlara veya binaya yönelik acil tehlikeyi 112’ye bildir.',
      },
      kaynak: 'MTA • BGS • USGS • Pennsylvania DEP',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Zemin Çöküyor',
      ozet: 'Görünen deliğin altındaki boşluk daha geniş olabilir. Kenarı denemeden sağlam zemine doğru uzaklaş.',
      yapilacaklar: [
        {
          ikon: 'shoe-print',
          baslik: 'Çöküntüye yaklaşma.',
          aciklama: 'Çatlak ve çökmüş alanların yanından geçme. Yakındakileri uyar, çocukları ve hayvanları geri çek.',
        },
        {
          ikon: 'door-open',
          baslik: 'Bina etkileniyorsa güvenle çık.',
          aciklama: 'Sağlam ve açık bir çıkış varsa binayı terk et. Çöken zemini veya hasarlı merdiveni aşmaya çalışma.',
        },
        {
          ikon: 'car',
          baslik: 'Araçla üzerinden geçme.',
          aciklama: 'Yolun ilerisinde çökme gördüğünde güvenli mesafede dur. Dar kalan asfaltın altı da boş olabilir.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: 'Acil tehlikeyi 112’ye bildir.',
          aciklama: 'Konumu ver. Çökmenin sürüp sürmediğini ve içeride kimse olup olmadığını söyle. Yakında boru, direk veya hasarlı yapı varsa söyle.',
        },
        {
          ikon: 'cancel',
          baslik: 'Kurtarma için aşağıya inme.',
          aciklama: 'Kişinin en son görüldüğü yeri uzaktan işaret et. Toprak yeniden çökebilir. Eğitimsiz birinin ip sarkıtıp inmesine izin verme.',
        },
      ],
      guvenliIpuclari: ['Çevreyi uyar.', 'Sağlam yere geç.', 'Adresini bildir.'],
      kacinilmasiGerekenler: ['Kenarına basma.', 'Asfaltı test etme.', 'Çukura atlama.'],
      ozelDurum: {
        ikon: 'office-building-outline',
        baslik: 'Güvenli çıkış kalmadıysa',
        aciklama: 'Hasarlı bölüm ve pencerelerden uzaklaşabildiğin güvenli bir yerde kal. 112’ye bina, kat ve odanı bildirerek kurtarma talimatını bekle.',
      },
      kaynak: 'MTA • BGS • USGS • Pennsylvania DEP',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Çökmeden Sonra',
      ozet: 'Zemin sakin görünürken bile boşluk genişleyebilir. Evin, yolun ve altyapının ayrı ayrı kontrol edilmesi gerekebilir.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Kapatılan alanın dışında kal.',
          aciklama: 'Güvenlik şeridi ve görevlilerin belirlediği sınırı koru. Eşya almak için hasarlı yapıya geri dönme.',
        },
        {
          ikon: 'wrench-outline',
          baslik: 'Altyapı hasarını bildir.',
          aciklama: 'Su sızıntısı, kopuk kablo veya gaz kokusunu güvenli yerden bildir. Boru ve elektrik tesisatına kendin müdahale etme.',
        },
        {
          ikon: 'clipboard-list-outline',
          baslik: 'Değişimleri güvenli yerden kaydet.',
          aciklama: 'İlk fark ettiğin saati, konumu ve yeni çatlakları yaz. Belgelemek için tehlikeli alana yaklaşma.',
        },
        {
          ikon: 'image-filter-hdr',
          baslik: 'Teknik inceleme iste.',
          aciklama: 'Zemindeki boşluğun nedeni ve boyutunu uzmanlar değerlendirsin. Çukuru moloz, beton veya toprakla kendin kapatma.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Dönüş için onay bekle.',
          aciklama: 'Yolun açılması evin güvenli olduğunu göstermez. Etkilenen bina ve tesisatlar için yetkililerin kararını öğren.',
        },
      ],
      guvenliIpuclari: ['Sınırı koru.', 'Kaçağı bildir.', 'Onay bekle.'],
      kacinilmasiGerekenler: ['Kendin doldurma.', 'Çite yaslanma.', 'Yapıya erken girme.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Yeni bir çöküntü oluşursa',
        aciklama: 'Önceki sınırın hâlâ güvenli olduğunu varsayma. Daha uzağa geçip insanları uyar. Hayati tehlike varsa yeniden 112’yi ara.',
      },
      kaynak: 'MTA • BGS • USGS • Pennsylvania DEP',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'kuraklik-ve-su-kitligi',
    kategori: 'dogal-afetler',
    ad: 'Kuraklık ve su kıtlığı',
    ikon: 'water-off-outline',
    oncesi: {
      baslik: 'Su Kıtlığından Önce',
      ozet: 'Kuraklık hem su miktarını hem de kalitesini etkileyebilir. İçme, yemek ve temel temizlik için güvenli su planı yap.',
      yapilacaklar: [
        {
          ikon: 'water-outline',
          baslik: 'Günlük kullanımı gözden geçir.',
          aciklama: 'Damlatan muslukları ve sızdıran rezervuarı onart. Düzenli sayaç takibiyle beklenmedik tüketim artışını fark edebilirsin.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Üç günlük yedek su ayır.',
          aciklama: 'Acil durumlar için kişi başına günde yaklaşık 4 litre güvenli su planla. Sıcak havada ve özel ihtiyaçlarda daha fazlası gerekebilir.',
        },
        {
          ikon: 'package-variant-closed',
          baslik: 'Uygun kapları seç.',
          aciklama: 'Gıdaya uygun, temiz ve sıkı kapaklı kap kullan. Önceden yakıt, deterjan veya ilaç konmuş kabı su için kullanma.',
        },
        {
          ikon: 'calendar-month-outline',
          baslik: 'Suyu tarihleyip sakla.',
          aciklama: 'Doldurma tarihini yaz. Kabı serin, güneş almayan ve kimyasallardan uzak bir yere koy. Kendi doldurduğun suyu altı ayda bir yenile.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Ek ihtiyaçları hesaba kat.',
          aciklama: 'Bebek, hasta ve evcil hayvanlar için ayrı miktar planla. Su kesintisinde belediyenin duyuru kanallarını nereden izleyeceğini öğren.',
        },
      ],
      guvenliIpuclari: ['Kaçakları gider.', 'Kaplara tarih yaz.', 'Temiz su ayır.'],
      kacinilmasiGerekenler: ['Kirli kap kullanma.', 'Güneşte saklama.', 'Stoku unutma.'],
      ozelDurum: {
        ikon: 'calculator',
        baslik: 'Dört kişilik ev örneği',
        aciklama: 'Dört kişi için günde yaklaşık 16 litre, üç günde yaklaşık 48 litre yedek su gerekir. Bu, temel kullanım için stok hesabıdır.',
      },
      kaynak: 'Tarım ve Orman Bakanlığı • CDC • Tennessee Acil Durum Yönetimi',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Su Kesintisi Sürüyor',
      ozet: 'Güvenli suyu önce içmek, yemek hazırlamak ve hijyen için ayır. Tasarruf ederken içtiğin suyu sağlıksız ölçüde kısma.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Dağıtım duyurularını takip et.',
          aciklama: 'Kesinti saatini, güvenli su dağıtım noktalarını ve kullanım kısıtlamalarını su idaresinden öğren.',
        },
        {
          ikon: 'hand-back-right-outline',
          baslik: 'Yedek suyu kirletme.',
          aciklama: 'Kaptan dökerek veya temiz musluktan su al. Ellerini, bardakları ve kepçeleri ortak kabın içine sokma.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Kaynağı belirsiz suyu içme.',
          aciklama: 'Dere, gölet ve kontrol edilmemiş kuyudan alınan su berrak görünse bile mikrop veya kimyasal içerebilir.',
        },
        {
          ikon: 'shower-head',
          baslik: 'Önce gereksiz tüketimi azalt.',
          aciklama: 'Araç ve balkon yıkamayı ertele. Diş fırçalarken musluğu kapat. Tuvalet sonrası ve yemek öncesi el temizliğini aksatma.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Hassas kişileri kontrol et.',
          aciklama: 'Çocuklar ve ileri yaştakilerde idrarın azalması, ağız kuruluğu veya baş dönmesine dikkat et. Ciddi durumda sağlık yardımı iste.',
        },
      ],
      guvenliIpuclari: ['Duyuruyu izle.', 'Kabı kapalı tut.', 'Hijyeni sürdür.'],
      kacinilmasiGerekenler: ['Dere suyu içme.', 'Kaba el sokma.', 'Su içmeyi bırakma.'],
      ozelDurum: {
        ikon: 'alert-circle-outline',
        baslik: 'Suyun güvenliği tartışmalıysa',
        aciklama: 'Kaynatma mikroplara karşı yararlı olabilir, ancak birçok kimyasalı gidermez. Yerel uyarının içme yasağı mı, kaynatma talimatı mı olduğunu kontrol et.',
      },
      kaynak: 'Tarım ve Orman Bakanlığı • CDC • Tennessee Acil Durum Yönetimi',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Su Yeniden Geldiğinde',
      ozet: 'Musluktan su akması içme yasağının kalktığını göstermez. Şebeke ve özel kuyu için güvenlik durumunu ayrı ayrı öğren.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Kısıtlama kalktı mı kontrol et.',
          aciklama: 'Su idaresi içilebilir olduğunu açıklayana kadar duyurudaki kuralları sürdür. Kaynağı güvenli suyla yemek yap.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Tesisat talimatına uy.',
          aciklama: 'Hatların akıtılması veya depo temizliği gerekiyorsa yerel yöntemi uygula. Belirtilen sırayı ve süreyi öğren.',
        },
        {
          ikon: 'flask-outline',
          baslik: 'Özel kuyuyu analiz ettir.',
          aciklama: 'Su seviyesi veya kalitesi değiştiyse yetkili laboratuvara başvur. Tadı ve kokusu tek başına güvenliği göstermez.',
        },
        {
          ikon: 'package-variant-closed',
          baslik: 'Yedeğini yenile.',
          aciklama: 'Kullanılmış kapları uygun şekilde temizle. Güvenli suyla doldurup tarihini işaretle. Süresi yaklaşan ambalajlı suyu değiştir.',
        },
        {
          ikon: 'leaf',
          baslik: 'Tasarruf alışkanlığını sürdür.',
          aciklama: 'Az su isteyen bitkileri tercih et. Sayaçtaki artışları yeniden karşılaştır ve bakım ihtiyaçlarını takip et.',
        },
      ],
      guvenliIpuclari: ['Duyuruyu doğrula.', 'Depoyu kontrol ettir.', 'Yedeği tamamla.'],
      kacinilmasiGerekenler: ['Suyu tatma.', 'Analizi atlama.', 'İsrafa dönme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Renk veya koku değişikse',
        aciklama: 'Suyu tadına bakarak deneme. Sağlayıcıya sokak ve bina bilgisiyle bildir. Güvenliği açıklanana kadar içme ve yemek için alternatif su kullan.',
      },
      kaynak: 'Tarım ve Orman Bakanlığı • CDC • Tennessee Acil Durum Yönetimi',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'volkanik-kul-yagisi',
    kategori: 'dogal-afetler',
    ad: 'Volkanik kül yağışı',
    ikon: 'volcano-outline',
    oncesi: {
      baslik: 'Volkanik Kül Yağmadan',
      ozet: 'Rüzgâr, volkanik külü patlama alanından çok uzağa taşıyabilir. İnce parçacıklar gözleri, solunumu ve cihazları etkiler.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'Uyarının kapsadığı alanı öğren.',
          aciklama: 'Külün beklendiği yerleri ve tahliye edilen bölgeleri ayır. Yetkililer çıkmanı istiyorsa evde kalmaya hazırlanarak oyalanma.',
        },
        {
          ikon: 'glasses',
          baslik: 'Göz ve solunum koruması hazırla.',
          aciklama: 'Kapalı koruyucu gözlük ile yüze iyi oturan N95 tipi maske bulundur. Lens yerine kullanabileceğin gözlüğü ayır.',
        },
        {
          ikon: 'door-closed',
          baslik: 'Evi kül girişine karşı hazırla.',
          aciklama: 'Pencere ve kapıların kapandığını kontrol et. Dışarıdan hava alan cihazların nasıl durdurulduğunu öğren.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Yiyecek ve suyu kapat.',
          aciklama: 'Kül girmemesi için gıdaları kapalı kaplarda sakla. Evcil hayvanların su ve yem kaplarını içeri al.',
        },
        {
          ikon: 'car',
          baslik: 'Gereksiz yolculuğu ertele.',
          aciklama: 'Kül görüşü azaltıp yol tutuşunu bozabilir. Araç ve hassas elektronik eşyaları mümkünse örtülü alanda tut.',
        },
      ],
      guvenliIpuclari: ['Uyarıları izle.', 'Gözlük hazırla.', 'Suyu kapat.'],
      kacinilmasiGerekenler: ['Lensle çıkma.', 'Yola gereksiz çıkma.', 'Tahliyeyi erteleme.'],
      ozelDurum: {
        ikon: 'weather-windy',
        baslik: 'Maske hangi durumda yetersiz kalır?',
        aciklama: 'Parçacık maskesi volkanik gazları süzmez. Gaz uyarısında veya tahliye emrinde maskeye güvenip bölgede kalma.',
      },
      kaynak: 'USGS • CDC',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Volkanik Kül Yağıyor',
      ozet: 'Tahliye emri yoksa ve bina güvenliyse içeri gir. Dışarı çıkman gerekirse gözlerini ve solunumunu koru.',
      yapilacaklar: [
        {
          ikon: 'home-outline',
          baslik: 'Pencere ve kapıları kapat.',
          aciklama: 'Kül çeken dış hava girişlerini uygun şekilde kapat. Evcil hayvanları içeri al ve külü içeri taşımamaya çalış.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'İnce parçacıklardan korun.',
          aciklama: 'Dışarıda N95 tipi maskeyi burun ve ağzı kapatacak şekilde tak. Koruyucu gözlük ve uzun kollu kıyafet kullan.',
        },
        {
          ikon: 'eye-outline',
          baslik: 'Gözünü ovuşturma.',
          aciklama: 'Gözde kül varsa temiz suyla nazikçe durula. Ağrı, batma veya görme sorunu sürerse sağlık yardımı al.',
        },
        {
          ikon: 'car',
          baslik: 'Kül bulutunda araç kullanma.',
          aciklama: 'Görüş kapanırsa güvenle yol dışına çık. Hareket zorunluysa farları yak, yavaşla ve öndeki araçla arayı aç.',
        },
        {
          ikon: 'alert-outline',
          baslik: 'Çatıda biriken külü takip et.',
          aciklama: 'Islanan kül ağırlaşır. Çatıdan çatırdama duyarsan veya sarkma görürsen güvenle uzaklaş ve 112’yi ara.',
        },
      ],
      guvenliIpuclari: ['İçeri geç.', 'Gözünü koru.', 'Duyuruyu dinle.'],
      kacinilmasiGerekenler: ['Çatıya çıkma.', 'Gözü ovuşturma.', 'Gazda maskeye güvenme.'],
      ozelDurum: {
        ikon: 'door-open',
        baslik: 'Tahliye kararı gelirse',
        aciklama: 'Külü temizlemeye veya aracı hazırlamaya vakit harcama. Görevlilerin açık tuttuğu güzergâhı kullan. Yol kapanırsa yeni yönlendirme iste.',
      },
      kaynak: 'USGS • CDC',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Kül Yağışı Durduğunda',
      ozet: 'Rüzgâr zemindeki külü tekrar havaya kaldırabilir. Temizliğe ancak alan güvenliyse ve yerel izin varsa başla.',
      yapilacaklar: [
        {
          ikon: 'shield-outline',
          baslik: 'Koruyucularını tak.',
          aciklama: 'Maske, kapalı gözlük, eldiven ve örtücü kıyafet kullan. Solunum hastalığı olanları ve çocukları temizlikten uzak tut.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Külü hafifçe nemlendir.',
          aciklama: 'Yerdeki külü uçuşmayacak kadar nemlendir. Suyla çamura çevirme. Çatıdaki külü hortumla ıslatma.',
        },
        {
          ikon: 'trash-can-outline',
          baslik: 'Atığı ayrı topla.',
          aciklama: 'Külü belediyenin söylediği biçimde ve belirlediği noktada biriktir. Lavabo, yağmur oluğu veya kanalizasyona sürükleme.',
        },
        {
          ikon: 'wrench-outline',
          baslik: 'Cihazları kontrol ettir.',
          aciklama: 'Hava girişlerine kül dolmuşsa motoru çalıştırma. Araç ve klima filtreleri için üreticinin bakım talimatına başvur.',
        },
        {
          ikon: 'cup-water',
          baslik: 'Su kaynağını doğrula.',
          aciklama: 'Açık depoya veya yağmur suyu sistemine kül karıştıysa içme. Yerel su idaresinin kullanım açıklamasını bekle.',
        },
      ],
      guvenliIpuclari: ['Maske tak.', 'Külü ayrı topla.', 'Filtreye baktır.'],
      kacinilmasiGerekenler: ['Kuru süpürme.', 'Gidere dökme.', 'Çatıya su tutma.'],
      ozelDurum: {
        ikon: 'hard-hat',
        baslik: 'Çatı temizliği gerekiyorsa',
        aciklama: 'Kül kaplı çatı kaygan ve yük altında olabilir. Çatıya çıkma. Alanı boş tut ve taşıma gücüyle temizlik için uzman desteği iste.',
      },
      kaynak: 'USGS • CDC',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'orman-yangini-dumani',
    kategori: 'dogal-afetler',
    ad: 'Orman yangını dumanı',
    ikon: 'smog',
    oncesi: {
      baslik: 'Duman Bölgeye Ulaşmadan',
      ozet: 'Uzak bir orman yangınının dumanı da solunumu etkileyebilir. Evin güvenliyse içerideki havayı temiz tutmaya hazırlan.',
      yapilacaklar: [
        {
          ikon: 'broadcast',
          baslik: 'İki duyuruyu ayrı izle.',
          aciklama: 'Yerel hava kalitesi bilgisini ve yangın tahliye emirlerini kontrol et. Yangın yaklaşıyorsa ilk öncelik güvenli tahliyedir.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Bir oda seç.',
          aciklama: 'Herkesin sığabildiği, kapı ve pencereleri kapanan, serin tutulabilecek bir oda seç. Eşyaların çıkışı kapatmadığını kontrol et.',
        },
        {
          ikon: 'fan',
          baslik: 'Uygun filtreyi hazırla.',
          aciklama: 'Varsa oda büyüklüğüne uygun, ozon üretmeyen bir hava temizleyici kullan. Yedek filtreyi ve kullanım talimatını bul.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Solunum planını hazırla.',
          aciklama: 'Astım veya kalp hastalığın varsa ilaçlarını ulaşılır tut. Belirtiler artarsa kiminle görüşeceğini hekiminle netleştir.',
        },
        {
          ikon: 'map-marker-outline',
          baslik: 'Alternatif kapalı yer belirle.',
          aciklama: 'Evin çok ısınması veya içeri yoğun duman girmesi durumunda ulaşabileceğin serin, havası temiz bir yer planla.',
        },
      ],
      guvenliIpuclari: ['Havayı izle.', 'Odayı hazırla.', 'İlacı yakın tut.'],
      kacinilmasiGerekenler: ['Tahliyeyi geciktirme.', 'Ozon cihazı kullanma.', 'Çıkışı kapatma.'],
      ozelDurum: {
        ikon: 'account-group-outline',
        baslik: 'Kimler önce korunmalı?',
        aciklama: 'Çocuklar, gebeler, ileri yaştakiler ve kalp veya akciğer hastalığı olanlar dumandan daha çok etkilenebilir. İhtiyaçlarını önceden konuş.',
      },
      kaynak: 'ABD Çevre Koruma Ajansı • CDC',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Dışarıda Yoğun Duman Var',
      ozet: 'Yangın yakındaysa tahliye talimatlarını izle. Sadece uzaktan duman geliyorsa dışarıdan giren parçacıkları azalt.',
      yapilacaklar: [
        {
          ikon: 'door-closed',
          baslik: 'Duman girişini sınırla.',
          aciklama: 'Pencere ve kapıları kapat. Uygunsa klimayı iç hava dolaşımına al. Dışarıdan duman çeken cihazları kullanma.',
        },
        {
          ikon: 'fan',
          baslik: 'Seçtiğin odada havayı süz.',
          aciklama: 'Odaya uygun hava temizleyiciyi üreticinin talimatına göre çalıştır. Cihazın hava girişini perdelerle veya eşyayla kapatma.',
        },
        {
          ikon: 'cancel',
          baslik: 'İçeride ek duman oluşturma.',
          aciklama: 'Sigara, mum, tütsü ve kızartmadan kaçın. Tozu havalandıracak süpürme işlerini ve yoğun egzersizi ertele.',
        },
        {
          ikon: 'shield-outline',
          baslik: 'Dışarıdaki süreyi kısalt.',
          aciklama: 'Zorunlu çıkışta yüze iyi oturan N95 tipi maske parçacıkları azaltabilir. Gazlara veya karbonmonoksite karşı korumaz.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Belirtileri ciddiye al.',
          aciklama: 'Hışıltı ya da öksürükte daha temiz havaya geç. Ciddi nefes darlığı, göğüs ağrısı veya bayılmada hemen 112’yi ara.',
        },
      ],
      guvenliIpuclari: ['Havayı süz.', 'Eforu azalt.', 'Sıcağı takip et.'],
      kacinilmasiGerekenler: ['Mum yakma.', 'Dışarıda spor yapma.', 'Maskeye bel bağlama.'],
      ozelDurum: {
        ikon: 'sun-thermometer-outline',
        baslik: 'Oda çok ısınırsa',
        aciklama: 'Pencereler kapalıyken sıcaklık tehlikeli düzeye çıkabilir. Tahliye yolları güvenliyse daha serin ve temiz havalı bir binaya geç.',
      },
      kaynak: 'ABD Çevre Koruma Ajansı • CDC',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Duman Dağıldıktan Sonra',
      ozet: 'Koku azaldığında bile havada parçacık kalabilir. Hava kalitesi iyileşince içeriye temiz hava al.',
      yapilacaklar: [
        {
          ikon: 'weather-partly-cloudy',
          baslik: 'Hava bilgisini yenile.',
          aciklama: 'Rüzgâr yön değiştirince duman geri gelebilir. Hava temizken odayı havalandır, duman dönüyorsa pencereleri kapat.',
        },
        {
          ikon: 'water-outline',
          baslik: 'Çöken tozu nemli bezle al.',
          aciklama: 'Hafif tozu sil ve zemini nemli paspasla temizle. Kuru süpürge veya yaprak üfleyici kullanma.',
        },
        {
          ikon: 'filter-outline',
          baslik: 'Filtreleri gözden geçir.',
          aciklama: 'Cihazı güvenle kapat. Üretici önerisine göre kirlenmiş filtreyi değiştir. Çıkan filtreyi evin içinde sallama.',
        },
        {
          ikon: 'shoe-print',
          baslik: 'Dışarıdaki etkinliğe yavaşça dön.',
          aciklama: 'Hava kalitesi uygunken hafif etkinlikle başla. Öksürük ve hırıltı artarsa durup temiz havaya geç.',
        },
        {
          ikon: 'stethoscope',
          baslik: 'Devam eden şikâyetleri izle.',
          aciklama: 'İnatçı öksürük, hırıltı veya sıklaşan astım yakınmaları için sağlık desteği al. Ciddi belirtilerde 112’yi ara.',
        },
      ],
      guvenliIpuclari: ['Kaliteyi kontrol et.', 'Nemli bez kullan.', 'Filtreyi yenile.'],
      kacinilmasiGerekenler: ['Külü üfleme.', 'Enkaza girme.', 'Öksürüğü küçümseme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'Binanın kendisi yandıysa',
        aciklama: 'Yanmış yapıların külü tehlikeli maddeler içerebilir. Giriş izni olmadan enkaza girme ve evdeki hafif toz gibi temizlemeye çalışma.',
      },
      kaynak: 'ABD Çevre Koruma Ajansı • CDC',
      kontrolEdilecek: true,
    },
  },
  {
    id: 'cig',
    kategori: 'dogal-afetler',
    ad: 'Çığ',
    ikon: 'landslide',
    oncesi: {
      baslik: 'Çığdan Önce',
      ozet: 'Dağda çığ riski varken rotayı değiştirmek veya geziyi ertelemek en güvenli seçenek olabilir.',
      yapilacaklar: [
        {
          ikon: 'weather-snowy',
          baslik: 'Hava ve çığ uyarılarına bak.',
          aciklama: 'Yeni kar, sert rüzgâr ve ani ısınma kar örtüsünü zayıflatabilir. Yerel görevlilerin kapattığı alanlara girme.',
        },
        {
          ikon: 'image-filter-hdr',
          baslik: 'Yalnızca bulunduğun eğime bakma.',
          aciklama: 'Yukarıdaki dik yamaçtan kopan kar düz alana kadar ulaşabilir. Dar vadilerden ve çığ yataklarından kaçın.',
        },
        {
          ikon: 'account-group-outline',
          baslik: 'Eğitimli grupla hareket et.',
          aciklama: 'Kontrolsüz karlı arazide yalnız ilerleme. Rotanı ve planladığın dönüş saatini bir yakınına bildir.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Kurtarma ekipmanını kontrol et.',
          aciklama: 'Pist dışı arazide herkesin çığ vericisi, sondası ve küreği olmalı. Kullanımını önceden uygulamalı öğren.',
        },
        {
          ikon: 'arrow-left',
          baslik: 'Geri dönüş işaretlerini tanı.',
          aciklama: 'Yeni çığ izi, ayak çevresinde yayılan çatlak veya kardan gelen tok çökme sesi duyarsan riskli yamaca ilerleme.',
        },
        {
          ikon: 'arrow-left-right',
          baslik: 'Riskli yamacı teker teker geç.',
          aciklama: 'Çığlar çoğunlukla 30–45 derece eğimli yamaçlarda kopar. Geçmek zorundaysan yamacın en üst veya en alt kısmını seç. Kalanlar güvenli yerde beklesin.',
        },
        {
          ikon: 'hard-hat',
          baslik: 'Bulunmanı kolaylaştıracak eşyaları al.',
          aciklama: 'Kask tak, parlak renkli giyin ve düdük taşı. Verici, sonda ve kürek yanında değilse pist dışına çıkma.',
        },
        {
          ikon: 'home-outline',
          baslik: 'Yerleşim yerindeki riski öğren.',
          aciklama: 'Evinin çığ yatağında olup olmadığını AFAD’a veya belediyeye sor. Çatıdaki karı uzmana temizlet. Acil durum çantanı hazır tut.',
        },
      ],
      guvenliIpuclari: ['Geri dönüş saati belirle.', 'Uyarıları kontrol et.', 'Denetimli pistte kal.'],
      kacinilmasiGerekenler: ['Yasağı aşma.', 'Tek başına yola çıkma.', 'Çığ yatağında mola verme.'],
      ozelDurum: {
        ikon: 'alert-outline',
        baslik: 'İz olması güvence sağlamaz',
        aciklama: 'Daha önce geçenlerin izleri karın sağlam olduğunu göstermez. Eğitim ve ekipman da tehlikeli bir yamaçta güvenlik sağlamaz.',
      },
      kaynak: 'MGM • AFAD • Avalanche.org • CDC',
      kontrolEdilecek: true,
    },
    durumAni: {
      baslik: 'Çığ Başladı',
      ozet: 'Hareket eden karın kenarına ulaşmaya çalış. Sürüklenirsen yüzünü koru ve nefes alabileceğin boşluk bırak.',
      yapilacaklar: [
        {
          ikon: 'bullhorn-outline',
          baslik: 'Hemen seslenerek uyar.',
          aciklama: 'Yakınındakilere tehlikeyi haber ver. Güvenliyse akışın kenarına doğru hareket ederek hattın dışına çık.',
        },
        {
          ikon: 'bag-personal-outline',
          baslik: 'Kayak ve batonu bırak, sırt çantanı çıkarma.',
          aciklama: 'Kayak ve batonlar seni aşağı çekebilir. Sırt çantası yüzeyde kalma ihtimalini artırır. Yakında sağlam bir ağaç varsa sıkıca tutun.',
        },
        {
          ikon: 'lifebuoy',
          baslik: 'Çığ hava yastığın varsa etkinleştir.',
          aciklama: 'Eğitimini aldığın çığ çantası varsa kar seni savurmadan sistemi devreye sok. Bu donanım gömülmeyi kesin önlemez.',
        },
        {
          ikon: 'waves',
          baslik: 'Yüzeye yakın kalmaya çalış.',
          aciklama: 'Sürüklenirken yüzme hareketi yap ve kar kütlelerini it. Ağzını kapalı tut. Başını çarpmalara karşı korumaya çalış.',
        },
        {
          ikon: 'weather-windy',
          baslik: 'Kar yavaşlarken yüzünü koru.',
          aciklama: 'Kar tamamen durmadan önce bir elinle ağız ve burnunun önünde nefes boşluğu aç. Diğer kolunu yüzeye uzatmaya çalış.',
        },
        {
          ikon: 'ear-hearing',
          baslik: 'Kar altında kalırsan enerjini koru.',
          aciklama: 'Ağzının önündeki boşluğu koru, başını sağa sola çevirerek genişlet. Kıpırdayamıyorsan gücünü tüketme. Yakınında kurtarıcıların sesini duyarsan ses ver.',
        },
        {
          ikon: 'car',
          baslik: 'Araçtaysan motoru ve ışıkları kapat.',
          aciklama: 'Egzoz gazı kabine dolabilir. Sigara içme, ateş yakma. Dışarısı güvenli değilse araçta kal. Kornayla ses ver, varsa bir çubuğu karın üstüne uzat.',
        },
      ],
      guvenliIpuclari: ['Akışın kenarına yönel.', 'Ağzını ve burnunu koru.', 'Son görülen yeri hatırla.'],
      kacinilmasiGerekenler: ['Akışa doğru koşma.', 'Gücünü boşuna harcama.', 'İkinci çığı göz ardı etme.'],
      ozelDurum: {
        ikon: 'eye-outline',
        baslik: 'Birinin sürüklendiğini görürsen',
        aciklama: 'Önce güvenli konuma geç. Kişinin gözden kaybolduğu yeri sabit bir kaya veya ağaçla eşleştir. Birinin hemen 112’yi aramasını sağla.',
      },
      kaynak: 'MGM • AFAD • Avalanche.org • CDC',
      kontrolEdilecek: true,
    },
    sonrasi: {
      baslik: 'Çığdan Sonra',
      ozet: 'Gömülen kişinin yaşama şansı yaklaşık 10 dakikadan sonra hızla düşer. İkinci çığ riskini değerlendirirken hemen yardım çağır.',
      yapilacaklar: [
        {
          ikon: 'image-filter-hdr',
          baslik: 'Yeni çığ riskini kontrol et.',
          aciklama: 'Kalan kar tabakasının kopabileceği alanın altına girme. Grubu çığ yolunun dışında topla ve eksik kişileri belirle.',
        },
        {
          ikon: 'phone-in-talk-outline',
          baslik: '112’ye kesin konum ver.',
          aciklama: 'Dağ, pist veya rota adını, koordinatları, olay saatini, gömülen kişi sayısını ve son görüldükleri noktayı bildir.',
        },
        {
          ikon: 'broadcast',
          baslik: 'Eğitimli ekip hemen harekete geçsin.',
          aciklama: 'Alan güvenliyse eğitimli grup arkadaşları aramaya gecikmeden başlasın. Bir kişi yardım çağırırken diğerleri görev alsın.',
        },
        {
          ikon: 'access-point',
          baslik: 'Vericini arama moduna al.',
          aciklama: 'Aramaya kişinin son görüldüğü noktanın aşağısından başla. Sinyalin en güçlü olduğu yerde sondayı kar yüzeyine dik batır.',
        },
        {
          ikon: 'shovel',
          baslik: 'Kazarken kişinin üzerine basma.',
          aciklama: 'Ağırlığın nefes aldığı boşluğu çökertebilir. Sondayı yerinde bırak ve yamacın alt tarafından kazmaya başla.',
        },
        {
          ikon: 'heart-pulse',
          baslik: 'Bulunan kişinin solunumunu kontrol et.',
          aciklama: 'Ağız ve burnun önündeki karı temizle. Normal solumuyorsa 112’nin yönlendirmesiyle temel yaşam desteğine başla.',
        },
        {
          ikon: 'snowflake-thermometer',
          baslik: 'Isı kaybını azalt.',
          aciklama: 'Soğuk zeminle kişi arasına yalıtıcı bir örtü koy, üzerini ört. Nazik hareket et. İyi görünse bile sağlık ekibinin değerlendirmesini sağla.',
        },
      ],
      guvenliIpuclari: ['Hızla yardım çağır.', 'Kişi sayısını doğrula.', 'Solunumu izle.'],
      kacinilmasiGerekenler: ['Riskli yamaca girme.', 'Yaralıyı sertçe taşıma.', 'Donan bölgeyi ovma.'],
      ozelDurum: {
        ikon: 'map-marker-outline',
        baslik: 'Yardım beklerken',
        aciklama: 'Ekiplerin ulaşacağı güvenli noktayı bildir. Son görülen yeri ve olay saatini not et. Kişisel eşya aramak için yamaca dönme.',
      },
      kaynak: 'MGM • AFAD • Avalanche.org • CDC',
      kontrolEdilecek: true,
    },
  },
];

// dogal-afetler.js dosyasındaki eski senaryolara eklenen "Öncesi" sekmeleri (senaryo kimliği -> sekme)
export const oncesiSekmeleri = {
  deprem: {
    baslik: 'Depremden Önce',
    ozet: 'Evde, okulda ve iş yerinde nerede korunacağını ve sarsıntı durunca nerede buluşacağını belirle.',
    yapilacaklar: [
      {
        ikon: 'book-open-variant',
        baslik: 'Her odada güvenli bir yer seç.',
        aciklama: 'Camdan, avizeden ve devrilebilecek dolaplardan uzak, sağlam bir masa bul. Masaya birkaç adımda ulaşabilmelisin.',
      },
      {
        ikon: 'wrench-outline',
        baslik: 'Devrilebilecek eşyaları sabitle.',
        aciklama: 'Kitaplık, gardırop ve televizyonu uygun bağlantılarla sabitle. Ağır eşyaları alt raflara indir.',
      },
      {
        ikon: 'bag-personal-outline',
        baslik: 'Afet çantanı kolay ulaşılır yerde tut.',
        aciklama: 'Su, bozulmayan yiyecek, düzenli ilaçların, düdük, fener, pil ve önemli belgelerin kopyalarını koy.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Evde tatbikat yap.',
        aciklama: 'Çök, Kapan, Tutun hareketini birlikte dene. Çocuklara ve hareket desteği gerekenlere kimin yardım edeceğini belirle.',
      },
      {
        ikon: 'map-marker-outline',
        baslik: 'Toplanma alanını öğren.',
        aciklama: 'e-Devlet’te en yakın afet ve acil durum toplanma alanını bul. İki ayrı yoldan yürüyerek ulaşmayı dene.',
      },
    ],
    guvenliIpuclari: ['Yatağa yakın fener bulundur.', 'Çıkışları açık tut.', 'Acil numaraları yaz.'],
    kacinilmasiGerekenler: ['Yatağın üstüne raf asma.', 'Ağır eşyayı yükseğe koyma.', 'Dolabı kapı önüne koyma.'],
    ozelDurum: {
      ikon: 'alert-circle-outline',
      baslik: 'Aile bireyleri farklı yerlerdeyse',
      aciklama: 'Şehir dışında bir yakınını ortak irtibat kişisi seç. Okulun öğrenci teslim planını öğren. Telefon çalışmazsa buluşacağınız yeri önceden kararlaştır.',
    },
    kaynak: 'AFAD • CDC • Dünya Sağlık Örgütü',
    kontrolEdilecek: true,
  },
  sel: {
    baslik: 'Selden Önce',
    ozet: 'Yoğun yağış uyarısı aldığında suyun hangi yolu kapatabileceğini ve yükseğe nereden çıkacağını düşün.',
    yapilacaklar: [
      {
        ikon: 'weather-pouring',
        baslik: 'Meteoroloji uyarılarını takip et.',
        aciklama: 'MGM’nin il ve ilçe uyarılarını kontrol et. AFAD ve yerel yönetimlerin tahliye duyurularını izle.',
      },
      {
        ikon: 'map-marker-path',
        baslik: 'Yüksek bir noktaya giden iki yol seç.',
        aciklama: 'Alt geçitlerden, dere yataklarından, köprü altlarından ve çukur yollardan geçmeyen güzergâhları önceden yürü.',
      },
      {
        ikon: 'home-outline',
        baslik: 'Bodrum kat riskini değerlendir.',
        aciklama: 'Sel uyarısı varsa bodrumdan ve su basabilecek alt katlardan erken ayrıl. Otoparka araç almaya inme.',
      },
      {
        ikon: 'file-document-outline',
        baslik: 'Belgelerini ve ilaçlarını koru.',
        aciklama: 'Kimlik kopyalarını ve ilaçlarını su geçirmez bir çantada yüksek bir yerde tut. Feneri ve telefonu şarj et.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Ailene tahliye planını anlat.',
        aciklama: 'Çocukların ve yürüme desteği gereken kişilerin kiminle çıkacağını kararlaştır. Evcil hayvanların taşıma kutusunu hazırla.',
      },
    ],
    guvenliIpuclari: ['Yüksek bir yer belirle.', 'Uyarıları açık tut.', 'Güzergâhı önceden dene.'],
    kacinilmasiGerekenler: ['Dere kıyısına park etme.', 'Alt geçitte bekleme.', 'Su yükselene dek oyalanma.'],
    ozelDurum: {
      ikon: 'alert-outline',
      baslik: 'Bulunduğun yerde yağmur yağmasa da',
      aciklama: 'Yukarı kesimlerdeki sağanak, dar vadide suyu hızla yükseltebilir. Dere yatağında kamp kurma. Suyun sesi veya seviyesi hızla artarsa hemen yükseğe çık.',
    },
    kaynak: 'AFAD • MGM • Nevada Acil Durum Yönetimi • CDC',
    kontrolEdilecek: true,
  },
  heyelan: {
    baslik: 'Heyelandan Önce',
    ozet: 'Uzun süren yağmurdan sonra yamaçtaki yeni çatlaklar, eğilen ağaçlar ve değişen su akışı uyarı işareti olabilir.',
    yapilacaklar: [
      {
        ikon: 'map-outline',
        baslik: 'Çevrendeki riskli yerleri öğren.',
        aciklama: 'Daha önce toprak kayan yamaçları, dere yataklarını ve yol yarmalarını belediyeden veya AFAD’dan öğren.',
      },
      {
        ikon: 'eye-refresh-outline',
        baslik: 'Zemindeki değişiklikleri izle.',
        aciklama: 'Yeni çatlaklar, şişen toprak veya eğilen istinat duvarı görürsen yaklaşmadan bir yetişkine ve yetkililere bildir.',
      },
      {
        ikon: 'water-outline',
        baslik: 'Su akışındaki değişime dikkat et.',
        aciklama: 'Yağmur sürerken derenin aniden durması veya çamurlanması, yukarıda bir kaymanın işareti olabilir.',
      },
      {
        ikon: 'map-marker-path',
        baslik: 'Kaçış yönünü önceden seç.',
        aciklama: 'Kaymanın ilerleyebileceği hattı geçmeden ulaşılabilen sağlam bir alan belirle. Dere yatağı boyunca kaçmayı planlama.',
      },
      {
        ikon: 'bell-ring-outline',
        baslik: 'Tahliye uyarısında erken ayrıl.',
        aciklama: 'Hareket başlamadan güvenli yoldan bölgeden çık. Desteğe ihtiyacı olan yakınlarını son ana bırakma.',
      },
    ],
    guvenliIpuclari: ['Yağış uyarısını izle.', 'Ailene yolu göster.', 'Çatlakları uzaktan bildir.'],
    kacinilmasiGerekenler: ['Şev kenarına yaklaşma.', 'Dere yatağında bekleme.', 'Kaymayı izlemeye gitme.'],
    ozelDurum: {
      ikon: 'ear-hearing',
      baslik: 'Uğultu veya taş çarpma sesi varsa',
      aciklama: 'Çatırtı, yer titreşimi ve yuvarlanan taşlar hızlı bir kaymayı haber verebilir. Sesin kaynağını aramak için yamaca gitme.',
    },
    kaynak: 'AFAD • USGS • CDC',
    kontrolEdilecek: true,
  },
  tsunami: {
    baslik: 'Tsunamiden Önce',
    ozet: 'Kıyıdaysan en yakın yüksek alanı, yaya tahliye yolunu ve denizin verebileceği uyarıları önceden öğren.',
    yapilacaklar: [
      {
        ikon: 'map-marker-outline',
        baslik: 'Bulunduğun kıyıyı tanı.',
        aciklama: 'Sahil, liman ve akarsu ağzında tahliye levhalarını ara. Konakladığın yere en yakın yüksek noktayı sor.',
      },
      {
        ikon: 'shoe-print',
        baslik: 'Güzergâhı yürüyerek dene.',
        aciklama: 'Kıyıdan uzaklaşan iki rota belirle. Trafik sıkışsa bile ailenin güvenli alana nasıl gideceğini planla.',
      },
      {
        ikon: 'pulse',
        baslik: 'Depremi bir uyarı olarak tanı.',
        aciklama: 'Kıyıda güçlü veya uzun süren bir deprem hissedersen önce sarsıntıdan korun. Ardından hemen yükseğe git.',
      },
      {
        ikon: 'waves',
        baslik: 'Denizden gelen işaretleri öğren.',
        aciklama: 'Suyun aniden çekilmesi veya hızla yükselmesi, denizden gelen olağan dışı uğultu ayrı ayrı uyarı sayılır.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Yüksekte buluşma yeri belirle.',
        aciklama: 'Aile üyeleri farklı yerlerdeyse birbirini aramak için kıyıya dönmeden nerede buluşacağınızı konuşun.',
      },
    ],
    guvenliIpuclari: ['Yüksek noktayı öğren.', 'Levhaları takip et.', 'Yaya yolunu dene.'],
    kacinilmasiGerekenler: ['Kıyıda buluşma planlama.', 'Sırf araca güvenme.', 'Tüm işaretleri bekleme.'],
    ozelDurum: {
      ikon: 'alert-circle-outline',
      baslik: 'Uyarı için çok az zaman olabilir',
      aciklama: 'Yakın bir depremde dalgalar resmî uyarıdan önce ulaşabilir. Doğal işaretlerden birini fark ettiğinde diğerlerini bekleme.',
    },
    kaynak: 'NOAA • ABD Ulusal Hava Servisi • AFAD',
    kontrolEdilecek: true,
  },
  firtina: {
    baslik: 'Fırtınadan Önce',
    ozet: 'Kuvvetli rüzgâr başlamadan gevşek eşyaları kaldır. Yağışla birlikte sel veya yıldırım uyarısı da olup olmadığına bak.',
    yapilacaklar: [
      {
        ikon: 'weather-cloudy',
        baslik: 'Uyarının saatini ve yerini öğren.',
        aciklama: 'MGM’nin uyarısındaki ilçeleri kontrol et. Yolculuk ve açık hava planını rüzgâr başlamadan değiştir.',
      },
      {
        ikon: 'flower-outline',
        baslik: 'Balkon ve bahçeyi düzenle.',
        aciklama: 'Saksı, sandalye, şemsiye ve çamaşır askısını içeri al. Ağır eşyaları devrilmeyecek şekilde sabitle.',
      },
      {
        ikon: 'home-outline',
        baslik: 'Evin en güvenli bölümünü seç.',
        aciklama: 'Pencereden uzak, iç tarafta kalan bir oda belirle. Kapı ve pencerelerin düzgün kapandığını önceden dene.',
      },
      {
        ikon: 'car',
        baslik: 'Aracı güvenli yere park et.',
        aciklama: 'Ağaç, direk, istinat duvarı, tabela ve çatı parçalarının düşebileceği yerlerden uzak bir alan seç.',
      },
      {
        ikon: 'flashlight',
        baslik: 'Kesintiye hazırlan.',
        aciklama: 'Pilli fener, radyo ve yedek güç kaynağını hazırla. Sürekli elektriğe bağlı tıbbi cihaz için yedek plan yap.',
      },
    ],
    guvenliIpuclari: ['Uyarı saatine bak.', 'Gevşek eşyaları kaldır.', 'Evcil hayvanları içeri al.'],
    kacinilmasiGerekenler: ['Çatıya kendin çıkma.', 'Ağacın altına park etme.', 'Hazırlığı geciktirme.'],
    ozelDurum: {
      ikon: 'hammer',
      baslik: 'Çatıda gevşek parçalar varsa',
      aciklama: 'Rüzgâr başlamadan önce bir uzmandan yardım iste. Fırtına yaklaşmışsa çatıya çıkma. Bina çevresindeki kişileri uzaktan uyar.',
    },
    kaynak: 'MGM • ABD Ulusal Hava Servisi • CDC',
    kontrolEdilecek: true,
  },
  'yildirim-tehlikesi': {
    baslik: 'Yıldırımdan Önce',
    ozet: 'Açık havada etkinlik yapacaksan ilk gök gürültüsünde nereye sığınacağını önceden belirle.',
    yapilacaklar: [
      {
        ikon: 'weather-lightning',
        baslik: 'Tahmini kontrol et.',
        aciklama: 'Gök gürültülü sağanak bekleniyorsa yüzme, piknik, kamp ve açık saha antrenmanını ertele.',
      },
      {
        ikon: 'office-building-outline',
        baslik: 'Gerçek bir sığınak seç.',
        aciklama: 'Duvarları ve çatısı olan sağlam bir bina bul. Açık tribün, çardak ve otobüs durağını sığınak olarak seçme.',
      },
      {
        ikon: 'car',
        baslik: 'Binaya ulaşamıyorsan alternatif belirle.',
        aciklama: 'Camları kapatılabilen, metal tavanlı kapalı araç uygundur. Üstü açık araç ve motosiklet koruma sağlamaz.',
      },
      {
        ikon: 'timer-outline',
        baslik: 'Sığınağa varış süresini hesapla.',
        aciklama: 'Sahilden, sahadan veya patikadan güvenli yere ulaşmayı dene. Yürümekte zorlananlara zaman ayır.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Etkinliği kimin durduracağını belirle.',
        aciklama: 'Bir kişi hava durumunu izlesin. İlk gök gürültüsünde herkesin aynı anda sığınağa gitmesini planla.',
      },
    ],
    guvenliIpuclari: ['Sığınağın yerini öğren.', 'Dönüş süresini hesapla.', 'Grubuna haber ver.'],
    kacinilmasiGerekenler: ['Çadıra güvenme.', 'Çardakta bekleme.', 'Yağışı bekleme.'],
    ozelDurum: {
      ikon: 'tent',
      baslik: 'Kamp alanında kalıyorsan',
      aciklama: 'Çadır yıldırıma karşı korumaz. Yakında güvenli bir bina veya metal tavanlı kapalı araç yoksa fırtına beklenen gün için planını değiştir.',
    },
    kaynak: 'CDC • ABD Ulusal Hava Servisi',
    kontrolEdilecek: true,
  },
  hortum: {
    baslik: 'Hortumdan Önce',
    ozet: 'Evin en alt güvenli katında dış duvarlardan uzak, penceresiz küçük bir yer seç. Herkes yolu bilsin.',
    yapilacaklar: [
      {
        ikon: 'office-building-outline',
        baslik: 'Sığınacağın odayı belirle.',
        aciklama: 'Su baskını riski olmayan bodrumu veya en alt kattaki penceresiz iç koridoru tercih et.',
      },
      {
        ikon: 'map-outline',
        baslik: 'Ev dışında da yer belirle.',
        aciklama: 'Okulda ve iş yerinde sığınma planını sor. Spor salonu gibi geniş açıklıklı çatıların altını seçenek olarak görme.',
      },
      {
        ikon: 'bag-personal-outline',
        baslik: 'Koruyucu eşyaları yakına koy.',
        aciklama: 'Sağlam ayakkabı, fener ve kalın örtüyü sığınma alanında tut. Baş koruyucun varsa kolay erişilir yerde sakla.',
      },
      {
        ikon: 'bell-ring-outline',
        baslik: 'Uyarıları duyabileceğinden emin ol.',
        aciklama: 'Telefonu şarj et. Gece veya elektrik kesintisinde duyuruları takip etmek için pilli radyo bulundur.',
      },
      {
        ikon: 'account-group-outline',
        baslik: 'Ailece kısa bir prova yap.',
        aciklama: 'Pencerelerin önünde durmadan odaya gitmeyi dene. Hareket desteğine ihtiyacı olanların yardımcısını belirle.',
      },
    ],
    guvenliIpuclari: ['İç odayı boş tut.', 'Başını koruyacak örtü ayır.', 'Birlikte prova yap.'],
    kacinilmasiGerekenler: ['Pencere yanı seçme.', 'Karavana güvenme.', 'Son ana kadar bekleme.'],
    ozelDurum: {
      ikon: 'tent',
      baslik: 'Çadır veya karavandaysan',
      aciklama: 'Fırtına yaklaşmadan önce yakınındaki sağlam binayı ve girişini öğren. Uyarı verildiğinde güvenle ulaşabiliyorsan oraya geç.',
    },
    kaynak: 'MGM • NOAA • CDC',
    kontrolEdilecek: true,
  },
};

export default yeniSenaryolar;
