# 🎓 Sunum Planı — Slayt 8'den İtibaren
## Slayt 1–7 hazır ✅ | Buradan devam et

> **Genel Yaklaşım:** Tüm ders sunumdan ilerleyecek. VS Code ekranları slaytlara görsel olarak yapıştırılacak.
> Aralarda canlı demo YOK — her şey slaytlarda anlatılacak.

---

## 📸 Hangi Görseli Nerede Kullan?

| Görsel Tipi | Ne Zaman Kullan | Nasıl Yap |
|-------------|-----------------|-----------|
| **Ekran Görüntüsü (SS)** | Tek bir anı göstermek için (kod, terminal çıktısı, GitHub sayfası) | `Win + Shift + S` ile al |
| **GIF** | 2-3 adımlık kısa süreçler için (komut yaz → sonuç gör) | **ShareX** veya **ScreenToGif** uygulamasıyla |
| **Kısa Video (10-15sn)** | Karmaşık akışlar için (GitHub'da PR açma, Pages ayarlama) | **OBS** veya **Xbox Game Bar** (`Win + G`) |

### 🏆 Benim Tavsiyem:
- **Çoğu slayt için SS yeter** — basit, net, hızlı yüklenir
- **Terminal komutları için GIF** harika olur — komutu yazıp sonucu gösterir, öğrenci akışı görür
- **GitHub tarayıcı adımları için kısa video (~15sn)** — tıklama akışı SS'den anlaşılmaz, video daha iyi

---

## 🎬 ÖNCESİNDE HAZIRLIK: Şu Görselleri Çek

Sunumu yapmadan önce bu görselleri sırayla çek ve kaydet. Sonra slaytlara yapıştır.

### Terminal GIF'leri (ScreenToGif ile):

| # | GIF İçeriği | Süre |
|---|-------------|------|
| G1 | VS Code'da `Ctrl + Backtick` ile terminal açılması | ~3sn |
| G2 | `git init` yaz → Enter → çıktıyı göster | ~5sn |
| G3 | `git status` yaz → kırmızı dosyalar görünsün | ~5sn |
| G4 | `git add .` → `git status` → yeşile döndü | ~8sn |
| G5 | `git commit -m "İlk commit: To-Do List"` → çıktı | ~6sn |
| G6 | `git log --oneline` → commit görünsün | ~4sn |
| G7 | `git diff` → kırmızı/yeşil fark görünsün | ~6sn |
| G8 | `git add .` → `git commit -m "Başlık güncellendi"` → `git push` | ~10sn |
| G9 | `git checkout -b footer-ekle` → `git branch` | ~6sn |
| G10 | Branch'te commit → push | ~10sn |

### Ekran Görüntüleri (SS):

| # | SS İçeriği |
|---|------------|
| S1 | VS Code sol panelde 3 dosya görünüyor (index.html, style.css, app.js) |
| S2 | Tarayıcıda To-Do List uygulaması çalışıyor (birkaç görev eklenmiş halde) |
| S3 | VS Code'da `index.html` açık — başlık satırı vurgulanmış |
| S4 | VS Code'da başlık değiştirilmiş hali |
| S5 | GitHub — New Repository sayfası (isim: todo-app yazılmış) |
| S6 | GitHub — Repo oluşturulduktan sonraki komut sayfası |
| S7 | GitHub — Push sonrası dosyaların göründüğü repo sayfası |
| S8 | GitHub — İkinci commit sonrası (2 commits yazıyor) |
| S9 | GitHub — "Compare & pull request" sarı banner |
| S10 | GitHub — PR açma sayfası |
| S11 | GitHub — Merge butonu |
| S12 | GitHub — Merge sonrası ✅ başarılı |
| S13 | VS Code'da `.gitignore` dosyası açık |
| S14 | VS Code'da `README.md` dosyası açık |
| S15 | GitHub — Settings → Pages sayfası |
| S16 | GitHub Pages — Yayınlanan site linki görünüyor |
| S17 | Tarayıcıda yayınlanan site açık (GitHub Pages URL'si adres çubuğunda) |

---

# 📑 SLAYT PLANI — Slayt 8'den İtibaren

---

## 🔵 SLAYT 8 — Terminal Nedir & Nasıl Açılır?

📝 **Slaytta yazacağın:**
```
Terminal = Bilgisayara komut yazarak iş yaptığınız yer

VS Code'da terminal açmak:
   Ctrl + `  (Tab'ın üstündeki tuş)

Windows'ta CMD açmak:
   Proje klasörüne git → Adres çubuğuna "cmd" yaz → Enter
   (Bu klasörde direkt terminal açılır! 💡)

⚠️ Terminal her zaman proje klasöründe açık olmalı!
```

📎 **Görseller:**
- **GIF G1** yapıştır → VS Code'da Ctrl+Backtick ile terminal açılması
- Yanına veya altına **İşaretli SS:** Windows dosya gezgininde adres çubuğuna "cmd" yazılmış hali (bunu kendin çek)

🎤 **Söyleyeceğin:**
> "Git komutları terminale yazılıyor. VS Code'un kendi terminali var, Ctrl + Backtick ile açıyorsunuz. Eğer VS Code kullanmıyorsanız, proje klasörüne gidip adres çubuğuna cmd yazarsanız o klasörde terminal açılır — çok pratik bir trick."

---

## 🔵 SLAYT 9 — Git İş Akışı: 3 Aşama

📝 **Slaytta yazacağın:**
```
Git İş Akışı — Fotoğraf Analojisi 📸

  ÇALIŞMA ALANI         HAZIRLIK (Stage)        KAYIT (Commit)
 ┌─────────────┐       ┌─────────────┐       ┌─────────────┐
 │ Kod yaz,    │  ──→  │ git add .   │  ──→  │ git commit  │
 │ değiştir    │       │             │       │ -m "mesaj"  │
 │             │       │ Poz ver 📸  │       │ Çek! ✅     │
 └─────────────┘       └─────────────┘       └─────────────┘

Neden 2 aşama?
→ 10 dosya değiştirdin ama sadece 3'ünü kaydetmek istiyorsun
→ git add ile SEÇİM yapabilirsin
```

📎 **Görsel:** Yok — sadece metin/diagram yeterli. İstersen fotoğraf makinesi ikonu ekle.

🎤 **Söyleyeceğin:**
> "Git'te iki aşama var. Önce `add` ile hazırlıyorsun, sonra `commit` ile kaydediyorsun. Fotoğraf çekmek gibi düşünün — önce poz ver, sonra deklanşöre bas."

---

## 🔵 SLAYT 10 — git init (Projeyi Başlat)

📝 **Slaytta yazacağın:**
```
git init

🧠 Ne yapıyor?
   Bu klasörde Git'i aktif hale getiriyor.
   Gizli bir .git klasörü oluşturuyor — Git'in beyni.

📌 Sadece 1 KERE çalıştırılır (proje başında)
```

📎 **Görseller:**
- **GIF G2** yapıştır → `git init` yazılıp çıktının görünmesi

🎤 **Söyleyeceğin:**
> "İlk komutumuz `git init`. Bu proje klasöründe Git'i başlatıyor. Gizli bir .git klasörü oluşuyor, tüm kayıtlar orada tutuluyor. Bunu sadece bir kere yapıyoruz."

---

## 🔵 SLAYT 11 — git status (Durumu Gör)

📝 **Slaytta yazacağın:**
```
git status

🧠 Ne yapıyor?
   "Şu an ne durumda?" sorusunun cevabı.
   Hangi dosyalar değişmiş, hangisi hazırlanmış gösteriyor.

   🔴 Kırmızı = Git bu dosyayı henüz tanımıyor
   🟢 Yeşil   = Dosya commit'e hazır

💡 Emin olmadığın her an git status yaz!
   Zarar vermez, sadece bilgi verir.
```

📎 **Görseller:**
- **GIF G3** yapıştır → `git status` yazılınca kırmızı dosyaların görünmesi

🎤 **Söyleyeceğin:**
> "Bu komut durumu gösteriyor. Bakın dosyalar kırmızı — Git bunları tanımıyor henüz. Kırmızı kötü değil, sadece 'bunları henüz takip etmiyorum' demek."

---

## 🔵 SLAYT 12 — git add (Sahneye Al)

📝 **Slaytta yazacağın:**
```
git add .

🧠 Ne yapıyor?
   Dosyaları hazırlık alanına (staging area) ekliyor.

   git add .           → TÜM dosyaları hazırla
   git add index.html  → Sadece TEK dosyayı hazırla

   "Fotoğraf çekilecek, herkes kameranın önüne geçsin!" 📸

Sonuç: git status yazınca dosyalar 🔴 → 🟢 olur
```

📎 **Görseller:**
- **GIF G4** yapıştır → `git add .` sonrası `git status` ile yeşile dönmesi

🎤 **Söyleyeceğin:**
> "Nokta tüm dosyaları ekle demek. Tek dosya eklemek isterseniz dosya adını yazarsınız. Bakın artık dosyalar yeşil — commite hazırlar."

---

## 🔵 SLAYT 13 — git commit (Kaydet!)

📝 **Slaytta yazacağın:**
```
git commit -m "İlk commit: To-Do List uygulaması"

🧠 Ne yapıyor?
   Hazırlanan dosyaların o anki halini KALICI olarak kaydediyor.

   -m  → "message" (mesaj) demek
   " " → Tırnak içine commit mesajı yazılır

   "Deklanşöre basıldı, fotoğraf çekildi!" ✅

⚠️ Commit mesajı ANLAMLI olmalı!
   6 ay sonra okuyunca ne yaptığınızı anlamalısınız.
```

📎 **Görseller:**
- **GIF G5** yapıştır → Commit komutunun yazılıp çalışması

🎤 **Söyleyeceğin:**
> "İlk commitimizi yapıyoruz! `-m` message yani mesaj demek. Tırnak içine ne yaptığınızı yazın. Anlamlı yazın — 'asdf' yazmayın."

---

## 🔵 SLAYT 14 — Commit Mesajları: İyi vs Kötü

📝 **Slaytta yazacağın:**
```
Commit Mesajları Önemlidir!

❌ YAPMAYIN                  ✅ YAPIN
──────────────               ────────────────────────
fix                          Görev silme butonu düzeltildi
asdf                         Filtreleme özelliği eklendi
deneme                       Ana sayfa responsive yapıldı
son hali                     Login formu eklendi
asd123                       Buton rengi güncellendi

💡 Kendinize sorun:
   "6 ay sonra bunu okursam ne yaptığımı anlar mıyım?"
```

📎 **Görsel:** Yok — tablo yeterli. Kırmızı/yeşil renklendirme yap.

🎤 **Söyleyeceğin:**
> "Soldakiler korkunç. Hiçbir şey anlaşılmıyor. Sağdakiler profesyonel. Alışkanlık meselesi."

---

## 🔵 SLAYT 15 — git log (Geçmişi Gör)

📝 **Slaytta yazacağın:**
```
git log --oneline

🧠 Ne yapıyor?
   Tüm commit geçmişini tek satırda gösteriyor.

   Örnek çıktı:
   a1b2c3d  İlk commit: To-Do List uygulaması

   Baştaki sarı kod (a1b2c3d) → Hash
   Her commitin benzersiz kimlik numarası (TC kimlik no gibi)

💡 --oneline parametresi okunaklı gösterir
```

📎 **Görseller:**
- **GIF G6** yapıştır → `git log --oneline` çıktısı

🎤 **Söyleyeceğin:**
> "Geçmişi görmek istediğinizde bunu yazarsınız. Baştaki sarı kod hash deniyor — her commitin parmak izi."

---

## 🔵 SLAYT 16 — GitHub'a Bağlanma & Push

📝 **Slaytta yazacağın:**
```
Kodu GitHub'a Yüklemek — 3 Adım

1️⃣ GitHub.com'da repo oluştur
   (+) → New Repository → "todo-app" → Create

2️⃣ Bilgisayarı GitHub'a bağla
   git remote add origin https://github.com/ebrar/todo-app.git
   
   remote = uzak sunucu (GitHub)
   origin = bağlantının adı (gelenek)
   URL    = GitHub'daki reponun adresi

3️⃣ Kodu gönder
   git branch -M main
   git push -u origin main

   push = "gönder" demek
   
BİLGİSAYAR ─── git push ───→ GITHUB ☁️
```

📎 **Görseller (yan yana veya üst üste):**
- **SS S5** → GitHub New Repository sayfası
- **SS S6** → Oluşturduktan sonra GitHub'ın gösterdiği komutlar sayfası

🎤 **Söyleyeceğin:**
> "Önce GitHub'da bir repo oluşturuyoruz. Sonra terminalde `remote add origin` ile bağlıyoruz — köprü kuruyoruz. Son olarak `push` ile gönderiyoruz."

---

## 🔵 SLAYT 17 — GitHub'da Sonuç

📝 **Slaytta yazacağın:**
```
Push Sonrası GitHub ✅

Dosyalarınız artık internette güvende!

✅ Bilgisayar bozulsa bile kodunuz kaybolmaz
✅ Herhangi bir bilgisayardan erişebilirsiniz
✅ Başkalarıyla paylaşabilirsiniz
```

📎 **Görseller:**
- **SS S7** → GitHub repo sayfası — dosyalar görünüyor (tam sayfa SS)

🎤 **Söyleyeceğin:**
> "İşte bakın, dosyalarımız GitHub'da! Artık bilgisayarınız çalınsa bile kodunuz güvende."

---

## 🔵 SLAYT 18 — Günlük Döngü: Değiştir → Push

📝 **Slaytta yazacağın:**
```
Yazılımcının Günlük Döngüsü 🔄

 KOD DEĞİŞTİR  →  git add .  →  git commit -m "mesaj"  →  git push
      ↑                                                        │
      └────────────────────────────────────────────────────────┘

Bu 3 komutu her gün, her değişiklikte yazacaksınız!

💡 Trick: Terminalde ↑ (yukarı ok) önceki komutu getirir
💡 Trick: Tab tuşu komut/dosya adını otomatik tamamlar
```

📎 **Görseller:**
- Sol tarafta **SS S3** → Eski başlık (index.html'de `<h1>Yapılacaklar Listesi</h1>`)
- Sağ tarafta **SS S4** → Yeni başlık (`<h1>📋 Günlük Görevlerim</h1>`)
- Altında **GIF G8** → add, commit, push akışı

🎤 **Söyleyeceğin:**
> "Bu döngüyü aklınıza kazıyın. Değiştir, add, commit, push. Bunu başlık değiştirmek gibi küçük bir değişiklikle gösteriyorum."

---

## 🔵 SLAYT 19 — git diff (Farkı Gör)

📝 **Slaytta yazacağın:**
```
git diff

🧠 Ne yapıyor?
   Son commit'ten bu yana neyin değiştiğini gösteriyor.

   🔴 Kırmızı satır (-) = Eski hali (silinen)
   🟢 Yeşil satır (+)   = Yeni hali (eklenen)

   Git siz söylemeden biliyor neyin değiştiğini!
```

📎 **Görseller:**
- **GIF G7** yapıştır → `git diff` çıktısı (kırmızı/yeşil satırlar)

🎤 **Söyleyeceğin:**
> "Değişiklikleri görmek istediğinizde `git diff` yazarsınız. Kırmızı eski, yeşil yeni. Çok faydalı."

---

## 🔵 SLAYT 20 — GitHub'da Değişiklik Görünümü

📝 **Slaytta yazacağın:**
```
Push sonrası GitHub'da her commiti görebilirsiniz

• Commit mesajları listelenir
• Her commitin içine tıklayıp değişiklikleri görebilirsiniz
• Kim, ne zaman, ne değiştirmiş — her şey kayıtlı
```

📎 **Görseller:**
- **SS S8** → GitHub'da 2 commits yazan repo sayfası (commit mesajları görünür)

🎤 **Söyleyeceğin:**
> "GitHub'da her commiti görebilirsiniz. Bakın, 2 commitimiz var. Tıklarsam satır satır neyin değiştiğini görürüm."

---

## 🔵 SLAYT 21 — Branch Nedir?

📝 **Slaytta yazacağın:**
```
Branch (Dal) Nedir? 🌳

Ana gövde (main) = Her zaman çalışan stabil kod
Dallar (branch)  = Yeni özellik denemeleri

main ─────●─────●─────────────●───── ✅ stabil
                 \           /
 yeni-ozellik     ●────●────●    🧪 deney alanı

✅ Başarılı → main'e birleştir
❌ Başarısız → dalı sil, main'e zarar gelmez

⚠️ İş yerlerinde KİMSE direkt main'e kod yazmaz!
```

📎 **Görsel:** Yok — ASCII diagram yeterli. İstersen renkli bir branch diagramı çiz (mor/yeşil).

🎤 **Söyleyeceğin:**
> "Branch dal demek. Ağaç düşünün — ana gövde main, dallar yeni özellikler. Dalda ne yaparsanız yapın, ana gövde etkilenmez. İş yerlerinde kimse direkt main'e yazmaz."

---

## 🔵 SLAYT 22 — Branch Komutları

📝 **Slaytta yazacağın:**
```
Branch Komutları

git checkout -b footer-ekle    Yeni branch oluştur + geç
git branch                     Hangi branch'tesin? (* aktif olan)
git checkout main              main branch'e geri dön

🧠 checkout = geçiş yap
   -b       = yeni branch oluştur (b = branch)
   isim     = branch'e verdiğin ad (istediğini yaz)
```

📎 **Görseller:**
- **GIF G9** yapıştır → `git checkout -b footer-ekle` + `git branch` çıktısı (yıldızlı aktif branch)

🎤 **Söyleyeceğin:**
> "Yeni branch oluşturmak için `checkout -b` ve isim yazıyoruz. `git branch` ile hangi branch'te olduğunuzu görürsünüz — yıldızlı olan aktif branch."

---

## 🔵 SLAYT 23 — Pull Request (PR) Nedir?

📝 **Slaytta yazacağın:**
```
Pull Request (PR) Nedir?

"Bu değişiklikleri yaptım, kontrol edip onaylar mısınız?"

Akış:
1. Branch'te çalış, commit et
2. GitHub'a push et            → git push origin branch-adi
3. GitHub'da PR aç             → "Compare & pull request"
4. Takım arkadaşın inceler     → Code Review ✍️
5. Onaylarsa birleştirilir     → Merge ✅

Neden PR? → Hatalı kod direkt canlıya çıkmasın diye!
```

📎 **Görseller (üst üste sırayla):**
- **SS S9** → GitHub'daki sarı "Compare & pull request" banner'ı
- **SS S10** → PR açma sayfası
- **SS S11** → Merge butonu

🎤 **Söyleyeceğin:**
> "PR iş yerlerinde her gün kullanılır. 'Ben bu kodu yazdım, bir bak' demenin resmi yolu. Takım arkadaşınız inceler, onaylarsa merge edilir."

---

## 🔵 SLAYT 24 — PR Sonucu: Merge

📝 **Slaytta yazacağın:**
```
Merge (Birleştirme) Tamamlandı ✅

Branch'teki değişiklikler main'e eklendi!

Sonra terminalde:
   git checkout main     → main'e geri dön
   git pull              → Değişiklikleri çek

pull = GitHub'dan bilgisayarına çekmek
       (push'un tersi)
```

📎 **Görseller:**
- **SS S12** → GitHub'da "Merged" yazısı ve ✅ tik

🎤 **Söyleyeceğin:**
> "Merge edildikten sonra terminalde main'e dönüp pull yapıyoruz ki bilgisayarımız da güncellensin."

---

## 🔵 SLAYT 25 — .gitignore

📝 **Slaytta yazacağın:**
```
.gitignore — Git'in Görmezden Geldiği Dosyalar

Bu dosyaya yazılanlar GitHub'a YÜKLENMEZ:

node_modules/     ← Çok büyük (yüzlerce MB)
.env              ← Şifreler, API anahtarları 🔐
*.log             ← Gereksiz log dosyaları
.DS_Store         ← Mac sistem dosyası

⚠️ Şifrelerinizi ASLA GitHub'a yüklemeyin!
```

📎 **Görseller:**
- **SS S13** → VS Code'da `.gitignore` dosyası açık

🎤 **Söyleyeceğin:**
> "Bu dosyadaki her şey Git tarafından yok sayılır. Özellikle şifreleri asla yüklemeyin."

---

## 🔵 SLAYT 26 — README.md

📝 **Slaytta yazacağın:**
```
README.md — Projenizin Vitrin Camı 🪟

GitHub'da reponuzu açan ilk kişi bunu görür!

Ne yazmalı:
• Proje ne yapıyor?
• Nasıl kurulur / çalıştırılır?
• Hangi teknolojiler kullanıldı?

✅ Her projede README olmalı
✅ Portfolyonuz için çok önemli
```

📎 **Görseller:**
- **SS S14** → VS Code'da README.md dosyası açık

🎤 **Söyleyeceğin:**
> "README projenizin kapak sayfası. GitHub'da reponuza gelen ilk bunu görür. Her projede mutlaka olmalı."

---

## 🔵 SLAYT 27 — GitHub Pages

📝 **Slaytta yazacağın:**
```
GitHub Pages — Ücretsiz Web Hosting! 🌐

Projenizi 1 dakikada internete yayınlayın:

1. Repo → Settings ⚙️
2. Sol menü → Pages
3. Branch: main → Save
4. 1 dakika bekle...

🎉 https://ebrar.github.io/todo-app/

Her push'ta site OTOMATİK güncellenir! 🔄
```

📎 **Görseller (üst üste):**
- **SS S15** → GitHub Settings → Pages sayfası (ayarlar görünür)
- **SS S16** → Pages'da site linkinin göründüğü an
- **SS S17** → Tarayıcıda yayınlanan site (adres çubuğunda github.io URL'si)

🎤 **Söyleyeceğin:**
> "En güzel kısım bu — projeniz 1 dakikada internette! İstediğiniz kişiye linki atabilirsiniz."

---

## 🔵 SLAYT 28 — Özet: Bugün Ne Öğrendik?

📝 **Slaytta yazacağın:**
```
Bugün Ne Öğrendik? ✅

✅ Git nedir, GitHub nedir, farkları ne
✅ git init → git add → git commit → git push
✅ Günlük döngü: Değiştir → Add → Commit → Push
✅ GitHub'da repo oluşturma
✅ Branch oluşturma ve Pull Request
✅ .gitignore ve README.md
✅ GitHub Pages ile ücretsiz yayınlama

🏆 5 Temel Komut:
git init · git add · git commit · git push · git checkout -b

Bu 5 komutla günlük ihtiyacınızın %90'ını karşılarsınız!
```

🎤 **Söyleyeceğin:**
> "Bugün çok şey öğrendik. En önemlisi şu 5 komut. Bunları bilirseniz yüzde 90 ihtiyacınızı karşılarsınız."

---

## 🔵 SLAYT 29 — Cheat Sheet (Fotoğraflayın!)

📝 **Slaytta yazacağın:**
```
Git Cheat Sheet 📋

TEMEL                    GITHUB                  BRANCH
git init     başlat      git remote add origin    git branch        listele
git status   durumu gör  git push     gönder      git checkout -b   oluştur
git add .    hazırla     git pull     çek         git checkout main geri dön
git commit   kaydet      git clone    indir
git log      geçmiş
git diff     fark gör    GÜNLÜK DÖNGÜ
                          add → commit → push 🔄

TRICKLERİ
↑ ok tuşu  → Önceki komutu getir    Tab       → Otomatik tamamla
Ctrl + `   → VS Code terminal       cls/clear → Terminali temizle
Adres çubuğu + cmd → O klasörde terminal aç (Windows)
```

🎤 **Söyleyeceğin:**
> "Bu slaytı fotoğraflayın. Unuttuğunuzda bakarsınız."

---

## 🔵 SLAYT 30 — Ödev & Kapanış

📝 **Slaytta yazacağın:**
```
📮 Bu Hafta Yapmanız Gerekenler

1. GitHub hesabı açın        → github.com
2. Git'i bilgisayarınıza kurun → git-scm.com
3. Bu projeyi kendi hesabınıza yükleyin
4. GitHub Pages ile yayınlayın
5. Linki bana gönderin!

Gelecek hafta kontrol edeceğim 😄

Teşekkürler! 🚀

Ebrar
```

🎤 **Söyleyeceğin:**
> "Bu hafta herkes GitHub hesabı açsın, Git'i kursun ve projeyi kendi hesabına yüklesin. Yaptığınızda linki bana atın!"

---

# 📱 GIF OLUŞTURMA REHBERİ

### Tavsiye Uygulama: **ScreenToGif** (Windows, ücretsiz)

1. https://www.screentogif.com adresinden indir
2. Aç → **Recorder** (Kaydedici) seç
3. Kayıt alanını VS Code terminalinin üstüne getir
4. ▶️ Kayda başla
5. Komutu yaz, Enter'a bas, sonucu bekle
6. ⏹️ Kaydı durdur
7. Editör açılır → gereksiz kareleri sil → **Save as GIF**

### GIF Ayarları:
- **FPS:** 10-15 yeterli (dosya boyutu küçük kalır)
- **Boyut:** Genişlik ~800px (slayta sığsın)
- **Süre:** 3-10 saniye ideal

### Alternatif: SS de yeterli!
GIF yapmak istemezsen her komut için 2 SS al:
1. Komut yazılmış hali
2. Çıktı görünen hali

İkisini yan yana yapıştır → "Önce / Sonra" efekti verir.

---

> **💡 Son not:** Görselleri çekmeden önce terminaldeki yazı boyutunu büyüt (`Ctrl + =`) ki slayta yapıştırınca arkadan okunabilsin. Font boyutu en az 16-18pt olsun.
