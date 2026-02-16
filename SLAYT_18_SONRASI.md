# 🎓 Slayt 18'den Sonrası — Detaylı Anlatım Rehberi

> **Kural:** Her slaytın altındaki 🎤 kısımlarını direkt okuyabilirsin.
> Cümleler doğal konuşma diliyle yazıldı — ezberlemeye gerek yok, oku yeter.

---

## 🔵 SLAYT 18 — Değişiklik Yaptıktan Sonra Ne Yapılır?

📝 **Slayt başlığı:**
```
Bir Şey Değiştirdim — Şimdi Ne Yapacağım?
```

📝 **Slayt içeriği:**
```
Her değişiklikten sonra bu 3 komutu yazın:

  1. git add .              → Değişiklikleri hazırla
  2. git commit -m "mesaj"  → Kaydet
  3. git push               → GitHub'a gönder

Örnek:
  Başlığı değiştirdim →
    git add .
    git commit -m "Başlık güncellendi"
    git push

Bu döngüyü her gün, her değişiklikte yapacaksınız 🔄
```

📎 **Görseller:**
- Solda: Eski başlık SS'i (değişiklik öncesi)
- Sağda: Yeni başlık SS'i (değişiklik sonrası)
- Altta: Terminal SS'i (3 komutun çalıştırıldığı an)

🎤 **Söyleyeceğin (direkt oku):**

> "Şimdi en önemli kısma geldik. Diyelim ki kodda bir şey değiştirdiniz — mesela başlığı değiştirdiniz. Bundan sonra ne yapacaksınız?"

> "Her seferinde aynı 3 komutu yazacaksınız: Birincisi `git add .` — değişiklikleri hazırla. İkincisi `git commit -m` ve tırnak içinde ne yaptığınızı yazın. Üçüncüsü `git push` — GitHub'a gönder."

> "Bu üçlüyü aklınıza kazıyın. **add, commit, push.** Yazılımcıların günlük rutini bu. Sabah kalkar, kod yazar, add commit push yapar. Her gün."

> "Bir trick vereyim: Terminalde yukarı ok tuşuna **↑** basarsanız önceki yazdığınız komutları geri getirir. Her seferinde yeniden yazmak yerine bunu kullanın."

---

## 🔵 SLAYT 19 — git diff: Neyi Değiştirdiğimi Görmek

📝 **Slayt başlığı:**
```
git diff — Neyi Değiştirdiğini Gör
```

📝 **Slayt içeriği:**
```
git diff

Commit yapmadan önce "acaba ne değiştirmişim?" diye bakmak için.

  🔴 Kırmızı satır (-) = Silinen / eski hali
  🟢 Yeşil satır (+)   = Eklenen / yeni hali

Git siz söylemeden biliyor neyin değiştiğini.

💡 Commit yapmadan önce git diff ile kontrol edin!
   Yanlışlıkla bir şey silmiş olabilirsiniz.
```

📎 **Görseller:**
- Terminal SS'i: `git diff` çıktısı (kırmızı ve yeşil satırlar görünsün)

🎤 **Söyleyeceğin (direkt oku):**

> "`git diff` komutu, son kayıttan bu yana neyin değiştiğini gösteriyor. Terminalde kırmızı olan satır eski hali, yeşil olan satır yeni hali."

> "Bu çok faydalı bir komut. Commit yapmadan önce `git diff` yazıp bakın — belki yanlışlıkla bir satır silmişsinizdir, fark edersiniz."

---

## 🔵 SLAYT 20 — GitHub'da Commitleri Görmek

📝 **Slayt başlığı:**
```
GitHub'da Her Şey Kayıtlı
```

📝 **Slayt içeriği:**
```
Push yaptıktan sonra GitHub'da:

• Tüm commitler listelenir
• Her commitin içine tıklayıp değişiklikleri görebilirsiniz
• Kim, ne zaman, hangi dosyada ne değiştirmiş — hepsi kayıtlı

Bilgisayarınız bozulsa bile geçmişiniz GitHub'da güvende ✅
```

📎 **Görseller:**
- GitHub repo sayfası SS'i — commit listesi görünür
- (Varsa) Bir commite tıklayınca açılan diff sayfası SS'i

🎤 **Söyleyeceğin (direkt oku):**

> "Push yaptıktan sonra GitHub'da tüm commitlrinizi görebilirsiniz. Bakın burada commit mesajları yazıyor. Birine tıklarsam hangi dosyada hangi satırın değiştiğini görebilirim."

> "Bu neden önemli? Çünkü bir gün bir hata yaparsınız ve 'dün ne değiştirmiştim ki bozuldu?' diye düşünürsünüz. GitHub'a bakarsınız, commit geçmişinde bulursunuz. Hayat kurtarır."

---

## 🔵 SLAYT 21 — Branch Nedir? (Somutlaştırılmış)

📝 **Slayt başlığı:**
```
Branch (Dal) — Ana Kodu Bozmadan Çalışmak
```

📝 **Slayt içeriği:**
```
Senaryo düşünün:

Projeniz çalışıyor ✅ (main branch)
Yeni bir özellik eklemek istiyorsunuz...
  Ama ya bozarsanız? 😰

Çözüm: BRANCH aç!
  → Projenin bir kopyasını oluştur
  → O kopya üzerinde çalış
  → Çalışırsa → Ana koda birleştir ✅
  → Bozulursa → Kopyayı sil, ana kod sapasağlam ❌→🗑️

Gerçek hayat örneği:
  main         = Canlıda çalışan site (müşteriler görüyor)
  yeni-ozellik = Deneme alanın (kimse görmüyor)
```

📎 **Görseller:**
```
main ─────●─────●──────────────●───── ✅ hep çalışır
                 \            /
 yeni-ozellik     ●────●────●     🧪 burada dene
```
Bu diagramı slayta koy (çizim olarak veya metin olarak).

🎤 **Söyleyeceğin (direkt oku):**

> "Şimdi çok önemli bir kavrama geliyoruz: **Branch**. Türkçesi **dal** demek."

> "Şöyle düşünün: Projeniz çalışıyor, müşteriler kullanıyor. Siz yeni bir özellik eklemek istiyorsunuz ama risk var — ya bozarsanız? Müşteriler bozuk site mi görsün?"

> "İşte bunun için branch açıyorsunuz. Branch projenizin bir kopyası gibi. O kopya üzerinde istediğiniz kadar deneme yaparsınız. Çalışırsa ana koda birleştirirsiniz. Çalışmazsa kopyayı silersiniz — ana koda hiç zarar gelmez."

> "Bunu bir restoran gibi düşünün: **main** müşterilerin yemek yediği salon — her zaman düzgün olmalı. **Branch** ise mutfak — orada yeni tarifler deniyorsunuz, beğenilirse menüye ekliyorsunuz."

---

## 🔵 SLAYT 22 — Branch Nasıl Oluşturulur?

📝 **Slayt başlığı:**
```
Branch Komutları
```

📝 **Slayt içeriği:**
```
Yeni branch oluştur ve geç:
  git checkout -b footer-ekle

    checkout = geçiş yap
    -b       = yeni oluştur (b = branch)
    isim     = istediğin adı ver

Hangi branch'tesin?
  git branch
    * footer-ekle   ← yıldızlı olan = şu an burdasın
      main

Ana koda geri dön:
  git checkout main
```

📎 **Görseller:**
- Terminal SS'i: `git checkout -b footer-ekle` çıktısı
- Terminal SS'i: `git branch` çıktısı (yıldızlı aktif branch)

🎤 **Söyleyeceğin (direkt oku):**

> "`git checkout -b` ve yanına bir isim yazıyorsunuz. Bu hem yeni bir branch oluşturuyor hem de o branch'e geçiyor. İsim istediğiniz bir şey olabilir — `footer-ekle`, `yeni-ozellik`, `hata-duzelt` gibi."

> "`git branch` komutu hangi branch'te olduğunuzu gösterir. Yıldız işareti olan aktif branch yani şu an orada çalışıyorsunuz demek."

> "İşiniz bitince `git checkout main` ile ana koda geri dönersiniz."

---

## 🔵 SLAYT 23 — Branch'te Çalışıp Push Etmek

📝 **Slayt başlığı:**
```
Branch'te Çalışma Akışı
```

📝 **Slayt içeriği:**
```
1. Branch oluştur      → git checkout -b footer-ekle
2. Kodda değişiklik yap  (VS Code'da dosyayı düzenle)
3. Kaydet ve gönder:
     git add .
     git commit -m "Footer eklendi"
     git push origin footer-ekle
                   ↑
          branch adını yazıyoruz!

⚠️ Dikkat: push yaparken "origin branch-adi" yazıyoruz
   çünkü bu yeni branch'i GitHub'a ilk kez gönderiyoruz.
```

📎 **Görseller:**
- Terminal SS'i: Branch'te yapılan commit ve push

🎤 **Söyleyeceğin (direkt oku):**

> "Branch'e geçtikten sonra her şey aynı — kod yazarsınız, add commit yaparsınız. Tek fark push'ta: `git push origin footer-ekle` yazıyorsunuz. Neden? Çünkü bu yeni branch'i GitHub'a ilk kez gönderiyorsunuz, GitHub'ın bu dalı bilmesi lazım."

> "Normal main'deyken sadece `git push` yetiyordu ama yeni branch'te ilk seferde branch adını belirtmeniz gerekiyor."

---

## 🔵 SLAYT 24 — Pull Request (PR) Nedir?

📝 **Slayt başlığı:**
```
Pull Request (PR) — Kodunu İncelet
```

📝 **Slayt içeriği:**
```
PR = "Bu değişiklikleri yaptım. Kontrol edip onaylar mısınız?"

İş yerlerinde şu şekilde çalışır:
  1. Mehmet branch'te yeni bir özellik yazar
  2. GitHub'da PR açar → "İnceleyir misiniz?"
  3. Ayşe kodu inceler → "Şurayı düzelt" veya "Güzel olmuş ✅"
  4. Onaylanırsa → Merge (birleştir)
  5. Özellik artık main'de → herkes kullanabilir

Neden direkt birleştirmiyoruz?
  → Başka birinin gözü hataları yakalar
  → Bu işleme "Code Review" denir
  → Profesyonel yazılım dünyasında ZORUNLU
```

📎 **Görseller:** Yok — metin yeterli. İstersen basit bir akış oku ekle.

🎤 **Söyleyeceğin (direkt oku):**

> "Pull Request, kısaca PR. Bu ne demek? Şöyle anlatayım:"

> "Diyelim Mehmet bir branch açtı, yeni bir özellik yazdı. Şimdi bunu direkt ana koda birleştirebilir mi? **Hayır.** Önce bir PR açıyor — yani diyor ki 'Ben bu değişiklikleri yaptım, biri bakar mı?'"

> "Takımdan Ayşe açıp bakıyor, kodu inceliyor. Buna **Code Review** deniyor. Eğer bir hata varsa 'şurayı düzelt' diyor. Hata yoksa onaylıyor ve merge ediliyor — yani ana koda birleştiriliyor."

> "Neden bu kadar uğraşıyoruz? Çünkü bir kişi hata yapabilir ama iki kişinin aynı hatayı gözden kaçırma olasılığı çok düşük. Bu yüzden tüm şirketler bunu yapıyor."

---

## 🔵 SLAYT 25 — GitHub'da PR Nasıl Açılır?

📝 **Slayt başlığı:**
```
GitHub'da Pull Request Açmak
```

📝 **Slayt içeriği:**
```
Branch'i push ettikten sonra GitHub'da:

1. Sarı banner çıkar → "Compare & pull request" tıkla
2. Ne yaptığını yaz → "Create pull request"
3. İnceleme sonrası → "Merge pull request"
4. Onay → "Confirm merge" ✅

Merge sonrası terminalde:
  git checkout main    → Ana koda geri dön
  git pull             → Değişiklikleri bilgisayarına çek
```

📎 **Görseller (üst üste veya yan yana):**
- SS: GitHub'daki sarı "Compare & pull request" banner'ı
- SS: PR oluşturma sayfası
- SS: Merge butonu
- SS: Merge başarılı ✅

🎤 **Söyleyeceğin (direkt oku):**

> "Push yaptıktan sonra GitHub'a gidin. Sarı bir banner çıkıyor: 'Compare & pull request'. Buna tıklayın."

> "Açılan sayfada ne yaptığınızı yazın — mesela 'Footer eklendi'. Sonra Create pull request butonuna basın."

> "Normalde burada takım arkadaşınız inceler ama biz şimdi kendimiz onaylayacağız. Merge pull request'e basın, Confirm merge'e basın. Bitti!"

> "Son olarak terminale dönüp `git checkout main` ve `git pull` yazın. Bu merge edilen değişiklikleri GitHub'dan bilgisayarınıza çeker. Pull, push'un tersi — push gönderir, pull çeker."

---

## 🔵 SLAYT 26 — .gitignore: Neleri Yüklememeliyiz?

📝 **Slayt başlığı:**
```
.gitignore — GitHub'a Yüklenmemesi Gerekenler
```

📝 **Slayt içeriği:**
```
Proje klasörüne ".gitignore" adında dosya oluşturun.
İçine yazılanlar GitHub'a YÜKLENMEZ:

  node_modules/    ← Yüzlerce MB, gereksiz
  .env             ← Şifreler, API anahtarları 🔐
  *.log            ← Log dosyaları
  .DS_Store        ← Mac sistem dosyası

⚠️ GERÇEK HİKAYE:
Bir geliştirici yanlışlıkla Amazon AWS anahtarını
GitHub'a yükledi. Birisi 10 dakikada bulup
binlerce dolarlık sunucu açtı. 💸

→ Şifrelerinizi ASLA GitHub'a yüklemeyin!
→ .gitignore hayat kurtarır
```

📎 **Görseller:**
- VS Code'da `.gitignore` dosyası açık SS

🎤 **Söyleyeceğin (direkt oku):**

> "Her projede bir `.gitignore` dosyası olmalı. Bu dosyanın içine yazdığınız şeyler Git tarafından tamamen görmezden gelinir — commit'e dahil edilmez, GitHub'a yüklenmez."

> "Mesela `node_modules` klasörü yüzlerce megabayt olabilir, bunu GitHub'a yüklemek gereksiz. Ama en önemlisi `.env` — bu dosyada şifreleriniz, API anahtarlarınız durur. Bunu yüklerseniz başınız büyük belaya girebilir."

> "Gerçek bir hikaye: Bir geliştirici Amazon AWS anahtarını GitHub'a yükledi. 10 dakika içinde birisi botu ile buldu ve binlerce dolarlık sunucu açtı. Bu yüzden `.gitignore` çok önemli."

---

## 🔵 SLAYT 27 — README.md: Projenin Kimliği

📝 **Slayt başlığı:**
```
README.md — Projenin Kapak Sayfası
```

📝 **Slayt içeriği:**
```
GitHub'da reponuzu açan ilk kişi README'yi görür.

Ne yazmalı:
  • Proje ne yapıyor?
  • Nasıl kurulur?
  • Nasıl çalıştırılır?
  • Hangi teknolojiler kullanıldı?

Markdown ile yazılır (.md uzantısı)
  # Başlık
  ## Alt başlık
  - Liste öğesi
  **kalın**   *italik*   `kod`

✅ Her projede README olmalı
✅ İş başvurularında projelerinize bakılır
✅ README yoksa → "Bu ne?" deyip kapatırlar
```

📎 **Görseller:**
- VS Code'da `README.md` dosyası açık SS
- (Bonus) GitHub'da README'nin nasıl göründüğü SS

🎤 **Söyleyeceğin (direkt oku):**

> "README projenizin kapak sayfası. Birisi GitHub'da reponuza girdiğinde ilk gördüğü şey bu."

> "Ne yaptığınızı, nasıl çalıştırılacağını yazın. Markdown diye bir formatla yazılıyor — başlık için susur işareti, liste için tire, kalın için çift yıldız kullanılıyor. Çok basit."

> "İş başvurusunda GitHub profilinize bakarlar. README'si olmayan bir repo görürlerse 'bu ne?' deyip kapatırlar. O yüzden her projenize README ekleyin."

---

## 🔵 SLAYT 28 — GitHub Pages: Siteyi Yayınla

📝 **Slayt başlığı:**
```
GitHub Pages — Projenizi İnternete Yayınlayın (Ücretsiz!) 🌐
```

📝 **Slayt içeriği:**
```
Adımlar:
  1. GitHub'da repo → Settings ⚙️
  2. Sol menü → Pages
  3. Branch: main seç → Save
  4. 1 dakika bekle...

🎉 Siteniz yayında!
   https://kullaniciadi.github.io/todo-app/

• Ücretsiz
• Her push'ta otomatik güncellenir
• HTML/CSS/JS projeler için çalışır
```

📎 **Görseller (üst üste):**
- SS: GitHub Settings → Pages ayar sayfası
- SS: Yayınlanan site linki
- SS: Tarayıcıda açık site (github.io URL'si adres çubuğunda)

🎤 **Söyleyeceğin (direkt oku):**

> "En güzel kısma geldik! Projenizi GitHub üzerinden ücretsiz olarak internete yayınlayabilirsiniz. Buna GitHub Pages deniyor."

> "Repo ayarlarına giriyorsunuz, sol menüden Pages'a tıklıyorsunuz, branch olarak main'i seçip Save ediyorsunuz. 1 dakika bekliyorsunuz ve siteniz internette yayında!"

> "Linki istediğiniz kişiye atabilirsiniz. Ve en güzel kısmı: bundan sonra her push yaptığınızda site otomatik güncellenir. Kodu değiştirip push yaparsınız, 1 dakika sonra site de güncellenmiş olur."

---

## 🔵 SLAYT 29 — Tüm Akışın Özeti

📝 **Slayt başlığı:**
```
Büyük Resim — Her Şey Bir Arada
```

📝 **Slayt içeriği:**
```
  git init                      ← Projeyi başlat (1 kere)
       ↓
  git add .                     ← Dosyaları hazırla
       ↓
  git commit -m "mesaj"         ← Kaydet
       ↓
  git remote add origin <url>   ← GitHub'a bağla (1 kere)
       ↓
  git push                      ← GitHub'a gönder
       ↓
  ─── DEĞİŞİKLİK YAP ───
       ↓
  git add . → commit → push    ← Tekrarla 🔄
       ↓
  ─── YENİ ÖZELLİK? ───
       ↓
  git checkout -b dal-adi       ← Branch aç
       ↓
  Çalış → add → commit → push  ← Branch'te çalış
       ↓
  GitHub'da PR aç → Merge      ← Birleştir
```

📎 **Görsel:** Bu akış diyagramını slayta koy — metin olarak veya basit bir çizim.

🎤 **Söyleyeceğin (direkt oku):**

> "İşte büyük resim! Baştan sona tüm akış burada. `git init` ile başlıyorsunuz, add commit push ile devam ediyorsunuz. Yeni özellik istiyorsanız branch açıyorsunuz, bitince PR ile birleştiriyorsunuz."

> "Bu akışı bir kere yaptığınızda ikinci seferde çok kolay gelecek. Üçüncü seferde düşünmeden yapacaksınız."

---

## 🔵 SLAYT 30 — Cheat Sheet (Fotoğraflayın!)

📝 **Slayt başlığı:**
```
Git Cheat Sheet 📋
```

📝 **Slayt içeriği:**
```
GÜNLÜK KOMUTLAR               GITHUB KOMUTLARI
───────────────                ────────────────
git init         başlat        git remote add origin <url>
git status       durumu gör    git push       gönder
git add .        hazırla       git pull       çek
git commit -m    kaydet        git clone <url> indir
git log          geçmiş
git diff         fark gör      BRANCH KOMUTLARI
                                ────────────────
                                git checkout -b <ad>  oluştur
TRICKS 💡                       git branch            listele
↑ ok tuşu → önceki komutu      git checkout main     geri dön
Tab       → otomatik tamamla
Ctrl + `  → VS Code terminal   GÜNLÜK DÖNGÜ
cls       → terminal temizle   add → commit → push 🔄
```

🎤 **Söyleyeceğin (direkt oku):**

> "Bu slaytı fotoğraflayın. Komutları unuttuğunuzda buraya bakarsınız."

---

## 🔵 SLAYT 31 — Ödev & Kapanış

📝 **Slayt başlığı:**
```
Bu Hafta Yapmanız Gerekenler 📮
```

📝 **Slayt içeriği:**
```
1. GitHub hesabı açın          → github.com
2. Git'i kurun                 → git-scm.com
3. Projeyi kendi hesabınıza yükleyin
4. GitHub Pages ile yayınlayın
5. Site linkini bana gönderin!

Gelecek hafta kontrol edeceğim 😄

Teşekkürler! 🚀
Ebrar
```

🎤 **Söyleyeceğin (direkt oku):**

> "Son olarak bu haftaki ödeviniz: Herkes bir GitHub hesabı açsın, Git'i bilgisayarına kursun ve bu projeyi — ya da kendi projenizi — GitHub'a yüklesin. GitHub Pages ile yayınlayıp linkini bana atsın."

> "Gelecek hafta herkesinkini kontrol edeceğim. Takıldığınız yer olursa bana yazın. Herkese teşekkürler, iyi çalışmalar!"

---

## 📌 HATIRLATMA: Bazı Kavramların Kısa Sözlüğü

Slaytlarda anlatırken bir kavram sorulursa hızlıca cevaplamak için:

| Kavram | Basit Açıklama |
|--------|----------------|
| **Repository (Repo)** | Projenizin GitHub'daki evi. Tüm dosyalar + geçmiş burada. |
| **Commit** | Kodunuzun o anki fotoğrafı. Bir save point. |
| **Branch** | Projenin kopyası. Ana kodu bozmadan deney yaparsın. |
| **Push** | Bilgisayardan GitHub'a gönder. |
| **Pull** | GitHub'dan bilgisayara çek. Push'un tersi. |
| **Clone** | GitHub'daki projeyi bilgisayarınıza indirmek. |
| **PR (Pull Request)** | "Kodumu incele ve onayla" demek. |
| **Merge** | İki dalı birleştirmek. PR onaylandıktan sonra yapılır. |
| **Code Review** | Başkasının kodunu incelemek. Hataları yakalar. |
| **main** | Ana dal. Canlıda çalışan kod. Hep stabil olmalı. |
| **origin** | GitHub bağlantısının adı. Gelenek olarak hep origin denir. |
| **Hash** | Her commitin benzersiz kimlik numarası (a1b2c3d gibi). |
| **Stage / Staging** | Commit öncesi dosyaları hazırlama alanı. git add bunu yapar. |
| **diff** | İki versiyon arasındaki fark. Kırmızı=eski, yeşil=yeni. |
| **.gitignore** | GitHub'a yüklenmemesi gereken dosyaların listesi. |
| **GitHub Pages** | GitHub'ın ücretsiz web hosting servisi. |
