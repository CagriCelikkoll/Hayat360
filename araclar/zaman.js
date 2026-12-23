// Bu dosya zamanı (milisaniye) insanların okuyacağı yazıya çevirir.
// "Yakınımı Gör" ve Koruma Modu ekranları kullanır. İnternet istemez.

// 5 -> "05"
function ikiHane(sayi) {
  return String(sayi).padStart(2, '0');
}

// Bugünse "14:32", başka günse "21.12.2026 14:32"
export function saatYazisi(zaman) {
  const tarih = new Date(zaman);
  const saat = ikiHane(tarih.getHours()) + ':' + ikiHane(tarih.getMinutes());
  if (tarih.toDateString() === new Date().toDateString()) {
    return saat;
  }
  return ikiHane(tarih.getDate()) + '.' + ikiHane(tarih.getMonth() + 1) + '.' + tarih.getFullYear() + ' ' + saat;
}

// "az önce", "12 dk önce", "3 saat önce", "2 gün önce"
export function neKadarOnce(zaman) {
  const dakika = Math.floor((Date.now() - zaman) / 60000);
  if (dakika < 1) {
    return 'az önce';
  }
  if (dakika < 60) {
    return dakika + ' dk önce';
  }
  const saat = Math.floor(dakika / 60);
  if (saat < 24) {
    return saat + ' saat önce';
  }
  return Math.floor(saat / 24) + ' gün önce';
}
