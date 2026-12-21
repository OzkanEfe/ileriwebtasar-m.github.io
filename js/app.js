// Uygulama: ekleme, düzenleme ve silme olaylarını yönetir.
const ALANLAR = ["ad", "yazar", "tur"];
const el = id => document.getElementById(id);
let duzenlenenId = null; // null ise yeni kayıt ekleniyor

function formuSifirla() {
  duzenlenenId = null;
  el("kitapForm").reset();
  el("formBaslik").textContent = "Yeni kitap";
  el("kaydet").textContent = "Ekle";
  el("vazgec").hidden = true;
  el("hata").textContent = "";
}

el("kitapForm").addEventListener("submit", e => {
  e.preventDefault();
  const kitap = {};
  ALANLAR.forEach(a => kitap[a] = el(a).value.trim());

  if (ALANLAR.some(a => !kitap[a])) {
    el("hata").textContent = "Alanlar boş olamaz.";
    return;
  }
  if (duzenlenenId) kitapGuncelle(duzenlenenId, kitap);
  else kitapEkle(kitap);

  formuSifirla();
  listeyiCiz();
});

el("vazgec").addEventListener("click", formuSifirla);

el("kitapListesi").addEventListener("click", e => {
  const { islem, id } = e.target.dataset;

  if (islem === "duzenle") {
    const kitap = kitaplariGetir().find(k => k.id === id);
    ALANLAR.forEach(a => el(a).value = kitap[a]);
    duzenlenenId = id;
    el("formBaslik").textContent = "Kitabı düzenle";
    el("kaydet").textContent = "Güncelle";
    el("vazgec").hidden = false;
    el("ad").focus();
  }

  if (islem === "sil") {
    // İlk tıklama onay ister, ikinci tıklama siler
    if (e.target.textContent === "Sil") {
      e.target.textContent = "Emin misin?";
      return;
    }
    kitapSil(id);
    if (duzenlenenId === id) formuSifirla();
    listeyiCiz();
  }
});

listeyiCiz();
