# Görev: Yeni afet konularını uygulamaya ekle

Önce CLAUDE.md'yi ve veri/senaryolar/index.js'in başındaki veri yapısı açıklamasını oku.
Yeni içerik bu klasördeki `yeni-konular.json` dosyasında: 73 konu, her birinde `oncesi`, `durumAni` ve `sonrasi`.
Dosya büyük (yaklaşık 500 KB). Tamamını okuma; bir iki konuya bak, kalanını betikle işle.

## 0. Başlamadan
- `git status` temiz değilse dur ve söyle.
- Mevcut alan adlarını, kategori kimliklerini, senaryo ekranını, Rehber ekranını ve veri/gorseller.js'i incele.
- JSON'daki alan adları bizimkilerden farklı olabilir. Uygulamanın mevcut alan adları geçerli; JSON'u onlara çevir.
- `kategori` alanında kategorinin ekrandaki adı yazıyor. Bunu mevcut kategori kimliğine eşle, yeni kategori açma.

## 1. Aktarma betiği
- betikler/konulari-aktar.mjs yaz. Metinleri elle yeniden yazma, betik JSON'dan harfi harfine aktarsın.
- `uygulamadakiKarsiligi` null olan 51 konu yeni senaryodur. Üç sekmesiyle ilgili kategoriye ekle.
- `uygulamadakiKarsiligi` dolu olan 22 konu uygulamada zaten var. Bunlara SADECE `oncesi` sekmesini ekle.
  Mevcut Durum Anı ve Sonrası metinlerine, adlarına ve kimliklerine dokunma. Karşılığı mevcut listedeki
  adıyla bul; bulamadığın olursa tahmin etme, raporda yaz.
- JSON'daki konuyla eşleşmeyen eski senaryolarda `oncesi` null kalsın.
- Eklenen her sekmede kontrolEdilecek: true olsun, Taslak etiketi görünsün.
- Üretilen veri dosyaları çok büyürse kategori başına ikinci bir dosya aç, index.js birleştirsin.
- Betik ikinci kez çalıştırılınca aynı konuyu iki kere eklemesin.

## 2. Senaryo ekranı
- "Öncesi" sekmesini Durum Anı'nın soluna ekle. Kart başlığı "Önceden Yapılacaklar" olsun.
- Ekran yine Durum Anı ile açılsın. Acil durumda kimse Öncesi sekmesine düşmemeli.
- `oncesi` null ise buton, diğer boş sekmelerdeki gibi soluk ve dokunulamaz olsun.
- Üç buton dar telefonda (360 px) sığsın.
- Madde sayısı her sekmede 5 değil: Çığ'da 7 ve 8 madde var.
- Görseli olmayan yeni konularda boş kutu kalmasın.

## 3. Rehber ve arama
- Rehber'deki mevcut 6 kart ve notu kalsın. Altına, `oncesi` dolu olan senaryoları kategorilere göre listele.
  Dokununca senaryo ekranı Öncesi sekmesiyle açılsın. Aynı metni ikinci kez kopyalama.
- Rehber'e JSON'daki `rehber112` ("112'ye ne söylemelisin?") kartını ekle.
- Acil Durum araması yeni konularda ve Öncesi başlıklarında da çalışsın.
- Listeler uzadı; 84 senaryoda kaydırma akıcı mı bak.

## 4. Kontrol listesi
- KONTROL_LISTESI.md'ye eklenen her konu için ad, eklenen sekmeler ve `kaynaklar` bağlantılarını betikle yaz.
- En üste şu "Öğretmen özellikle baksın" bölümünü koy:
  1. Çığ: Kardeşimin metninde ağır ekipmanın atılması yazıyordu. AFAD sırt çantasının çıkarılmamasını söylüyor, öyle yazıldı.
  2. Çığ, araçta: Metinde iç lambanın açık kalması yazıyordu. AFAD ışıkların söndürülmesini söylüyor, öyle yazıldı.
  3. Çığ: "İlk 15-18 dakika" yerine "yaklaşık 10 dakika" yazıldı (2024'te yayımlanan İsviçre verisi).
  4. Siber kriz: "2-4 litre" yerine, Kuraklık konusuyla aynı olsun diye "yaklaşık 4 litre" yazıldı.
  5. Siber kriz: "Uçak modu" önerisi çıkarıldı, çünkü uçak modunda 112 geri arayamaz ve uyarı gelmez.
  6. Siber kriz: "Banka hesap bilgileri" çıktısı listeden çıkarıldı, "şifre ve PIN yazma" uyarısı eklendi.
  7. Göz yıkama süresi: Temizlik ürününde 15-20, kimyasal sızıntıda 10-15 dakika yazıyor. İkisi farklı kaynaktan.
  8. Kanyonda ani sel: "Suyun üstünde kal." başlığı yüzmek gibi anlaşılıyordu, "Yüksekte kal." yapıldı.
- Zaten var olan 22 senaryoda, JSON'daki `durumAni` ve `sonrasi` ile bizdeki metni karşılaştır. Birbirine ters düşen
  öneri varsa (biri "yap", diğeri "yapma" diyorsa) değiştirme; iki cümleyi yan yana KONTROL_LISTESI.md'ye yaz.

## 5. Dene
- Betikle: toplam 84 senaryo, tekrar eden kimlik yok, zorunlu alanlar dolu, ikon adları kurulu kütüphanede var.
  Olmayan ikon varsa en yakınıyla değiştir ve raporda yaz.
- Web'de dokunarak: Deprem (üç sekme), Çığ, Siber saldırı ve altyapı krizi, Hipotermi, Öncesi'si olmayan bir eski
  senaryo, Rehber'den Öncesi'ne geçiş, "siber" ve "cig" aramaları.
- Android paketi hatasız oluşuyor mu?

## Sınırlar
- Koruma Modu, Bluetooth, harita ve izin dosyalarına dokunma. Yeni paket kurma.
- Bu klasör APK'ya ve EAS yüklemesine girmesin (referans/ zaten .easignore'da mı, kontrol et).
- CLAUDE.md'deki veri yapısı ve klasör bölümünü güncelle.
- Build başlatma, commit/push yapma.

Bitince değişen dosyaları, gerçekten neyi denediğini, neyi deneyemediğini, bulduğun çelişkileri ve commit için
Summary/Description önerini yaz. Sonra DUR.
