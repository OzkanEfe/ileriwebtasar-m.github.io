# Kitap Listesi

Kullanıcının okuduğu kitapları düzenli bir şekilde kayıt altında tutmasını sağlayan, sunucu ve veritabanı kurulumu gerektirmeyen tarayıcı tabanlı bir web uygulamasıdır. İleri Web Tabanlı dersi kapsamında modüler bir yapıyla geliştirilen projede tüm kayıtlar tarayıcının localStorage alanında saklanır.

## Öne Çıkan Özellikler

- *Kitap Ekleme:* Kitap adı, yazar ve tür bilgileriyle yeni kitap kaydı oluşturulur; zorunlu alanlar boş bırakıldığında kullanıcı uyarılır.
- *Kayıt Düzenleme:* Listede bulunan herhangi bir kitabın bilgileri düzenleme işlemiyle güncellenip anında arayüze ve yerel depolamaya yansıtılır.
- *Kayıt Silme:* Her kitap satırında yer alan *Sil* butonu sayesinde istenen kayıt listeden kaldırılır.
- *Kalıcı Yerel Depolama:* Veriler tarayıcının localStorage belleğinde (kitap_listesi_verileri anahtarı altında) tutulduğu için sayfa yenilense ya da tarayıcı kapatılıp açılsa bile korunur.
- *Liste Sayacı ve Geri Bildirim:* Toplam kayıtlı kitap sayısı ekranda güncel olarak gösterilir; ekleme, güncelleme ve silme işlemlerinde bilgilendirme mesajları görüntülenir.
- *Güvenli Veri Yazdırma:* Kullanıcı tarafından girilen metinler arayüze HTML olarak işlenmeden güvenli biçimde (textContent / HTML karakter temizleme) aktarılır.
- *Duyarlı (Responsive) Tasarım:* Bootstrap 5 bileşenleri sayesinde masaüstü, tablet ve mobil ekran boyutlarına uyum sağlar.

## Dosya ve Modül Yapısı

Uygulama; veri yönetimi, arayüz çizimi ve kullanıcı etkileşimlerini birbirinden ayıracak şekilde modüler dosyalara bölünmüştür:

text
kitap-listesi/
├── index.html     # Sayfa iskeleti, kitap formu ve kitap listesi tablosu
├── style.css      # Başlık, form kartı ve liste için özel stil ayarları
├── storage.js     # localStorage okuma, ekleme, güncelleme ve silme işlemleri
├── ui.js          # Tablonun, sayacın ve bildirim alanının ekrana çizilmesi
└── app.js         # Form doğrulama, düzenleme akışı ve olay dinleyicileri


## Kurulum ve Çalıştırma

1. GitHub sayfasından projeyi *Download ZIP* seçeneğiyle indirin ve arşivden çıkarın ya da git clone komutuyla bilgisayarınıza kopyalayın.
2. Dosyaların klasör yapısını değiştirmeden index.html dosyasını güncel bir web tarayıcısında açın (isteğe bağlı olarak VS Code *Live Server* eklentisiyle de çalıştırabilirsiniz).
3. Form alanlarını doldurarak yeni kitap ekleyin; listedeki kayıtları *Düzenle* ve *Sil* butonlarıyla yönetin.

> *Not:* Bootstrap arayüz dosyaları CDN üzerinden yükleniyorsa tasarımın eksiksiz görüntülenmesi için internet bağlantısı gerekir.

## Kullanılan Teknolojiler

- *HTML5* – Sayfa yapısı ve form alanları
- *CSS3* – Özel görünüm ve yerleşim ayarları
- *Bootstrap 5* – Duyarlı ızgara sistemi, kart, form ve tablo bileşenleri
- *Vanilla JavaScript* – Modüler yapı, DOM yönetimi ve localStorage API
