// Veri katmanı: sadece localStorage ile ilgilenir.
const ANAHTAR = "kitaplar";

function kitaplariGetir() {
  return JSON.parse(localStorage.getItem(ANAHTAR)) || [];
}

function kitaplariYaz(liste) {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function kitapEkle(kitap) {
  kitaplariYaz([...kitaplariGetir(), { ...kitap, id: Date.now().toString() }]);
}

function kitapGuncelle(id, bilgi) {
  kitaplariYaz(kitaplariGetir().map(k => k.id === id ? { ...bilgi, id } : k));
}

function kitapSil(id) {
  kitaplariYaz(kitaplariGetir().filter(k => k.id !== id));
}
