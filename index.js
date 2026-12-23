// Bu dosya uygulamanın giriş kapısıdır: telefon uygulamayı başlatınca ilk bunu okur.
// Normalde expo-router kendi girişini kullanır. Biz araya Koruma Modu görevini ekledik, çünkü
// uygulama kapalıyken Android sadece bu dosyayı çalıştırır, ekranları (app/ klasörünü) hiç açmaz.
// Görev bir ekranın içinde tanımlansaydı arka planda bulunamazdı.

import 'expo-router/entry'; // Ekranları başlatır
import './araclar/korumaGorevi'; // Arka plan konum görevini tanıtır (Koruma Modu kapalıysa hiçbir şey yapmaz)
