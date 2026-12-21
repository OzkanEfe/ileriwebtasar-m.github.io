// Arayüz katmanı: kitap kartlarını ekrana çizer.
function butonOlustur(yazi, stil, islem, id) {
  const buton = document.createElement("button");
  buton.className = "btn btn-sm me-2 " + stil;
  buton.textContent = yazi;
  buton.dataset.islem = islem;
  buton.dataset.id = id;
  return buton;
}

function listeyiCiz() {
  const liste = kitaplariGetir();
  const govde = document.getElementById("kitapListesi");
  govde.innerHTML = "";

  liste.forEach(k => {
    const kart = document.createElement("article");
    kart.className = "kitap";
    // textContent: girilen metin HTML olarak çalışmaz (güvenlik)
    [["span", "etiket", k.tur], ["h3", "", k.ad], ["p", "yazar", k.yazar]].forEach(([tip, sinif, metin]) => {
      const oge = document.createElement(tip);
      oge.className = sinif;
      oge.textContent = metin;
      kart.appendChild(oge);
    });
    const butonlar = document.createElement("div");
    butonlar.className = "butonlar";
    butonlar.append(
      butonOlustur("Düzenle", "btn-outline-secondary", "duzenle", k.id),
      butonOlustur("Sil", "btn-outline-danger", "sil", k.id)
    );
    kart.appendChild(butonlar);
    govde.appendChild(kart);
  });

  document.getElementById("toplam").textContent = liste.length;
  document.getElementById("bosMesaj").hidden = liste.length > 0;
}
