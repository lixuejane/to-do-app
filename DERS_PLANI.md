# 🎓 Git & GitHub Ders Planı (30 Dakika)
## Eğitmen: Ebrar

> **Proje:** Yapılacaklar Listesi (To-Do List)
> **Eğitmen:** Ebrar
> **Hedef Kitle:** Git/GitHub'ı hiç bilmeyen öğrenciler
> **Gerekli Araçlar:** VS Code, Terminal, Tarayıcı, GitHub hesabı

---

## ⏱️ Zaman Planı

| Dakika | Konu |
|--------|------|
| 0–5 | Giriş: Tanışma, Git & GitHub nedir? |
| 5–8 | Projeyi tanıt, tarayıcıda göster |
| 8–13 | `git init`, `git add`, `git commit` |
| 13–17 | GitHub'da repo aç, `remote add`, `push` |
| 17–21 | Değişiklik yap → commit → push döngüsü |
| 21–25 | Branch & Pull Request |
| 25–27 | `.gitignore` ve `README.md` |
| 27–29 | GitHub Pages ile yayınlama |
| 29–30 | Soru-Cevap |

---

## 📖 BÖLÜM 1 — Giriş & Tanışma (0:00 – 5:00)

### 🎤 Açılış konuşması (kendini tanıt, ortamı ısıt):

> "Herkese merhaba, ben **Ebrar**. Bugün sizlerle çok önemli bir konuyu konuşacağız: **Git ve GitHub**. Bu iki aracı öğrendiğinizde yazılım dünyasında çok büyük bir adım atmış olacaksınız."

> "Şöyle başlayalım — sizce neden bu kadar önemli? Şu an dünyada neredeyse her yazılım projesi Git kullanıyor. Google, Microsoft, Apple, hepsi. İş başvurusu yaptığınızda ilk baktıkları şeylerden biri GitHub profiliniz."

### 🤔 Öğrencilere soru sor (etkileşim kur):

> "Bir sorum var: Daha önce bir proje üzerinde çalışırken kodunuz bozuldu mu hiç? Geri almak istediniz ama yapamadınız mı? Ya da arkadaşınızla aynı dosya üzerinde çalışıp birbirinizin kodunu ezdiniz mi?"

> *(Cevapları dinle, gülümse)* "İşte Git tam olarak bu sorunu çözüyor."

### 💡 Git nedir? (Basit anlatım):

> "Git bir **versiyon kontrol sistemi**. Adını duyunca karmaşık gelmesin. Çok basit aslında:"

> "Kodunuzun her halini kaydeder. Bir nevi oyunlardaki **save point** gibi düşünün — oyunu kaydediyorsunuz, başka yollar deniyorsunuz, işe yaramazsa o save point'e geri dönüyorsunuz. Git de kodunuz için bunu yapıyor."

### 📦 Kavram Kutusu: Temel Terimler

```
┌──────────────────────────────────────────────────────────────────┐
│  📌 KAVRAMLAR — Bunları aklınıza kazıyın!                       │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Repository (Repo) = Projenizin tüm dosyalarını ve geçmişini    │
│                      tutan klasör. "Proje deposu" gibi düşünün. │
│                                                                  │
│  Commit   = Kodunuzun o anki halinin fotoğrafı.                  │
│              Her commit bir save point'tir.                      │
│                                                                  │
│  Branch   = Projenin paralel bir kopyası. Ana kodu bozmadan      │
│              yeni özellik denemek için kullanılır.                │
│              Türkçesi: "dal". Ağaç gibi düşünün —                │
│              ana gövde (main) + dallar (branch'ler).             │
│                                                                  │
│  Push     = Bilgisayarınızdaki commitleri GitHub'a göndermek.    │
│  Pull     = GitHub'daki değişiklikleri bilgisayarınıza çekmek.  │
│  Clone    = GitHub'daki bir projeyi bilgisayarınıza indirmek.   │
│                                                                  │
│  Pull Request (PR) = "Bu değişikliği yaptım, inceleyip          │
│              onaylar mısınız?" demek. Kod inceleme sistemi.      │
│                                                                  │
│  Merge    = İki dalı (branch) birleştirmek.                      │
│              PR onaylandıktan sonra yapılır.                     │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 📂 Analoji ile pekiştir:

> "Hepimiz bunu yapmışızdır: Word'de bir ödev yazıyorsunuz..."
> - `odev_v1.docx`
> - `odev_v2.docx`
> - `odev_FINAL.docx`
> - `odev_GERCEKTEN_FINAL.docx`
> - `odev_ARTIK_BU_SON.docx`
>
> *(Öğrenciler gülecek)* "İşte Git bunu otomatik, düzenli ve profesyonelce yapıyor. Bir daha dosya ismiyle uğraşmak yok."

### 🌐 GitHub nedir? (Git'ten farkı):

> "Peki GitHub ne? Git ile GitHub aynı şey mi? **Hayır!** Bu çok karıştırılıyor, dikkat edin:"

> "**Git** sizin bilgisayarınızda çalışan bir araç. **GitHub** ise bu kayıtları internette saklayabileceğiniz bir platform. Yani Git lokal, GitHub uzak (remote)."

> "Bir analoji daha vereyim: Git sizin **günlüğünüz** — her gün not tutuyorsunuz. GitHub ise o günlüğün **bulut yedeği** — internette güvende, istediğiniz yerden erişebiliyorsunuz, ve başkalarıyla paylaşabiliyorsunuz."

### Tahtaya / ekrana yaz:
```
Git    = Bilgisayarındaki kayıt sistemi (lokal)
GitHub = İnternetteki depo (remote/uzak)
```

> "Bu farkı asla unutmayın. İş görüşmesinde sorarlarsa böyle cevaplayın." 😄

### 🏢 Neden öğrenmeliyiz? (Motivasyon):

> "Size şunu söyleyeyim: Bugün bir şirkete yazılımcı olarak başvursanız, mülakatta size 'GitHub hesabın var mı?' diye soracaklar. LinkedIn kadar önemli artık."

> "Ayrıca ekip çalışması yapacaksanız — ki gerçek dünyada her zaman ekip çalışması var — Git bilmek **zorunlu**. 5 kişi aynı projede çalışıyorsa, Git olmadan bu iş yürümez."

---

## 📖 BÖLÜM 2 — Projeyi Tanıt (5:00 – 8:00)

### Yapılacaklar:
1. VS Code'da proje klasörünü aç
2. Dosyaları göster: `index.html`, `style.css`, `app.js`
3. `index.html`'i tarayıcıda aç
4. Birkaç görev ekle, tamamla, sil — çalıştığını göster

### 🎤 Söyleyeceğin şeyler:

> "Şimdi önce size bugün üzerinde çalışacağımız projeyi göstereyim. Bu bir **Yapılacaklar Listesi** uygulaması. Ben bunu sizin için hazırladım."

> 🖥️ *(Ekranında TARAYICIYI aç)* "Bakın, görev ekleyebiliyoruz, tamamlayabiliyoruz, silebiliyoruz. Filtreleme var. Sayfa yenilense bile görevler kaybedilmiyor çünkü tarayıcının hafızasında tutuluyor."

> 🖥️ *(Ekranında VS CODE'a geç)* "Şimdi VS Code'a dönelim. Bakın projemiz sadece **3 dosyadan** oluşuyor:"
> - `index.html` → Sayfanın iskeleti, HTML yapısı
> - `style.css` → Görünüm, renkler, tasarım
> - `app.js` → Mantık, tıklayınca ne olacak vs.

> "Bu projeyi şimdi Git ile takip etmeye başlayacağız. Her değişikliğimizi kaydedip GitHub'a yükleyeceğiz. Hazır mısınız?"

---

## 📖 BÖLÜM 3 — İlk Git Komutları (8:00 – 13:00)

### 🖥️ Ekran geçişi: VS CODE → TERMİNAL

> "Şimdi terminale geçiyorum. VS Code'un içindeki terminali kullanacağız."

### 💡 Terminal Nasıl Açılır? (Trick)

```
┌──────────────────────────────────────────────────────────────────┐
│  🛠️ TERMİNAL AÇMA TRICKLERİ                                    │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  VS Code'da:                                                     │
│    Ctrl + ` (backtick tuşu — Tab'ın üstündeki tuş)               │
│    ya da üst menü: Terminal → New Terminal                        │
│                                                                  │
│  Windows CMD açmak isterseniz:                                   │
│    1. Proje klasörüne gidin (dosya gezgininde)                   │
│    2. Adres çubuğuna "cmd" yazın → Enter                         │
│       (Bu klasörde direkt CMD açılır, cd yazmaya gerek yok!)     │
│                                                                  │
│  PowerShell kullanıyorsanız:                                     │
│    Aynı komutlar çalışır, fark yok.                              │
│                                                                  │
│  ⚠️ ÖNEMLİ: Terminal her zaman proje klasörünüzde açık olmalı!  │
│  Eğer yanlış klasördeyseniz komutlar çalışmaz.                   │
│  Kontrol: terminalde "dir" yazınca dosyalarınızı görmelisiniz.  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

> "Bakın şimdi terminali açıyorum. Dikkat edin, terminal proje klasörümde açık — aşağıda klasör yolunu görebilirsiniz."

### Adım adım terminalde yap:

**1. Git'i başlat:**
```bash
git init
```

> 🧠 **Ne işe yarıyor?** "Bu komut, bu klasörde Git'i aktif hale getiriyor. Aslında gizli bir `.git` klasörü oluşturuyor. Bu klasör Git'in beyni — tüm kayıtlar burada tutuluyor. Artık Git bu klasörü izliyor."

> "Bunu sadece **bir kere** çalıştırıyoruz — proje başında. Her commit'te yazmaya gerek yok."

**2. Durumu kontrol et:**
```bash
git status
```

> 🧠 **Ne işe yarıyor?** "Bu komut 'şu an ne durumda?' diye soruyor. Hangi dosyalar değişmiş, hangisi eklenmiş gösteriyor."

> "Bakın, dosyalarımız **kırmızı renkte** görünüyor. Kırmızı 'ben bu dosyaları henüz tanımıyorum, takip etmiyorum' demek. Bunları Git'e tanıtmamız lazım."

> 💡 "**İpucu:** `git status` komutunu sık sık kullanın. Emin olmadığınız her an yazın. Zarar vermez, sadece bilgi verir."

**3. Dosyaları sahneye al (stage):**
```bash
git add .
```

> 🧠 **Ne işe yarıyor?** "`git add` dosyaları **hazırlık alanına** (staging area) ekliyor. Nokta (.) 'tüm dosyaları ekle' demek."

> "Tekrar `git status` yazarsak, bakın dosyalar artık **yeşile** döndü — commitlenmeye hazırlar."

```bash
git status
```

> ⚠️ **ÖNEMLİ AÇIKLAMA — İki aşamalı sistem:**
>
> "Git'te iki aşama var. Bu çok önemli, dikkat edin:"
>
> "Önce `add` ile dosyaları **sahneye alıyorsun** (hazırlıyorsun), sonra `commit` ile **kalıcı olarak kaydediyorsun**."
>
> "Bunu bir fotoğraf çekmek gibi düşünün:"
> - `git add` = Poz verin, herkes kameranın önüne geçsin 📸
> - `git commit` = Deklanşöre bas, fotoğraf çekildi! ✅

```
 Dosya değişir → git add (hazırla) → git commit (kaydet)
                    📸 poz ver          📸 çek!
```

**4. İlk commit:**
```bash
git commit -m "İlk commit: To-Do List uygulaması"
```

> 🧠 **Ne işe yarıyor?** "Bu komut dosyaların o anki halini **kalıcı olarak** kaydediyor. `-m` parametresi 'message' yani mesaj demek. Tırnak içindeki yazı commit mesajı."

> "Bu mesaj 'bu kayıtta ne yaptım?' sorusunun cevabı. **Anlamlı yazın!** Çünkü 6 ay sonra bu projeye döndüğünüzde, commit geçmişine bakıp ne yaptığınızı anlamanız gerekecek."

**5. Log'u göster:**
```bash
git log --oneline
```

> 🧠 **Ne işe yarıyor?** "Tüm commit geçmişini gösteriyor. `--oneline` her commiti tek satırda gösterir — daha okunaklı."

> "İşte ilk kaydımız burada görünüyor. Başındaki sarı kod (**hash** deniyor) her commitin benzersiz kimlik numarası — TC kimlik no gibi."

### ⚡ Önemli vurgu:
> "Commit mesajı yazarken kendinize sorun: '6 ay sonra bunu okursam ne yaptığımı anlar mıyım?'"

| ❌ Kötü Mesaj | ✅ İyi Mesaj |
|--------------|-------------|
| `fix` | `Görev silme butonu düzeltildi` |
| `asdf` | `Filtreleme özelliği eklendi` |
| `son hali` | `Responsive tasarım güncellendi` |

### 🔄 Şimdiye kadarki akış:

```
┌─────────┐     ┌──────────┐     ┌────────────┐
│  git    │ ──→ │ git add  │ ──→ │ git commit │
│  init   │     │    .     │     │ -m "mesaj" │
│         │     │          │     │            │
│ "Git'i  │     │ "Dosya-  │     │ "Kaydet,   │
│ başlat" │     │  ları    │     │  fotoğrafı │
│         │     │  hazırla"│     │  çek!"     │
└─────────┘     └──────────┘     └────────────┘
  1 kere          her seferinde    her seferinde
```

---

## 📖 BÖLÜM 4 — GitHub'a Yükleme (13:00 – 17:00)

### 🖥️ Ekran geçişi: TERMİNAL → TARAYICI (GitHub)

> "Şimdi terminali bırakıyorum, **tarayıcıya geçiyorum**. GitHub.com'a gidiyoruz."

### Adım adım yap:

**1. GitHub'da yeni repo oluştur:**

> 🖥️ *(TARAYICIDA — github.com)* "Bakın şu an GitHub'dayım. Sağ üst köşede **+** işareti var, ona tıklıyorum."

- github.com → sağ üstte **"+"** → **New repository**
- İsim: `todo-app`
- Public seç
- README ekleme ❌ (biz zaten proje oluşturduk, boş bırakın)
- **Create repository**

> 🧠 **Repository (Repo) ne demek?** "Az önce kavramlar kutusunda gördük: Repository, projenizin tüm dosyalarını ve geçmişini tutan depo. GitHub'da bir repo oluşturunca, projeniz için internette bir ev açmış oluyorsunuz."

> "Public seçtik — yani herkes görebilir. Portfolyonuz için bu iyi. Private seçerseniz sadece siz görürsünüz."

**2. 🖥️ Ekran geçişi: TARAYICI → TERMİNAL (VS Code)**

> "GitHub repo sayfasında bize bazı komutlar gösteriyor. Şimdi **terminale dönüyorum** ve bunları yazacağım."

```bash
git remote add origin https://github.com/ebrar/todo-app.git
```

> 🧠 **Ne işe yarıyor?** "Bu komut bilgisayarımızdaki projeyi GitHub'daki repoya **bağlıyor**. Bir köprü kuruyor aralarında."
>
> - `remote` = uzak sunucu demek (GitHub)
> - `add` = ekle
> - `origin` = bu bağlantıya verdiğimiz isim (gelenek olarak hep `origin` denir)
> - Sondaki URL = GitHub'daki reponuzun adresi

> 💡 "**Trick:** Bu URL'yi GitHub repo sayfasından kopyalayabilirsiniz. Yeşil **Code** butonuna tıklayın → HTTPS linkini kopyalayın."

**3. Kodu gönder:**
```bash
git branch -M main
git push -u origin main
```

> 🧠 **Ne işe yarıyor?**
> - `git branch -M main` → Ana dalımızın adını `main` olarak ayarlıyor
> - `git push` → Bilgisayardaki commitleri GitHub'a **gönderiyor**
> - `-u origin main` → "Bundan sonra `git push` dediğimde hep origin'in main branch'ine gönder" demek

> ⚠️ **İlk push'ta GitHub giriş isteyebilir!** Bu normal. Kullanıcı adınızı ve **Personal Access Token**'ınızı girin (şifre değil, token!). Token'ı GitHub → Settings → Developer Settings → Personal Access Tokens'dan oluşturabilirsiniz.

### 🖥️ Ekran geçişi: TERMİNAL → TARAYICI (GitHub)

> "Şimdi **tarayıcıya dönüyorum**. GitHub sayfasını yeniliyorum..."

> "İşte kodumuz artık GitHub'da! 🎉 Bakın, dosyalarımız burada görünüyor. `index.html`, `style.css`, `app.js` — hepsi yüklendi."

### Söyleyeceğin şeyler:

> "Artık bilgisayarınız bozulsa, çalınsa bile kodunuz güvende. Herhangi bir bilgisayardan GitHub'dan çekip devam edebilirsiniz. Bu yüzden her projenizi GitHub'a yükleyin."

### 🔄 Push akışı görseli:

```
  BİLGİSAYARINIZ                          GITHUB
 ┌──────────────┐    git push         ┌──────────────┐
 │  Lokal Repo  │  ──────────────→    │  Remote Repo │
 │  (sizde)     │                     │  (internette)│
 │              │    git pull         │              │
 │              │  ←──────────────    │              │
 └──────────────┘                     └──────────────┘
```

---

## 📖 BÖLÜM 5 — Değişiklik Döngüsü (17:00 – 21:00)

> "Şimdi en önemli kısma geldik. Gerçek hayatta en çok kullanacağınız döngü bu: **Değiştir → Add → Commit → Push**."

### 🖥️ Ekran geçişi: TARAYICI → VS CODE (editör)

> "VS Code'a geçiyorum. `index.html` dosyasını açıyorum."

### Canlı demo yap:

**1. `index.html`'de başlığı değiştir:**

> 🖥️ *(VS CODE'DA — index.html dosyasında)* "Bakın şu an editördeyim. Başlığı buluyorum ve değiştiriyorum."

```html
<!-- Eski -->
<h1>Yapılacaklar Listesi</h1>

<!-- Yeni -->
<h1>📋 Günlük Görevlerim</h1>
```

> "Dosyayı kaydediyorum (Ctrl + S). Şimdi bu değişikliği Git'e kaydedelim."

### 🖥️ Ekran geçişi: VS CODE (editör) → TERMİNAL

> "Terminale geçiyorum. Bakalım Git bu değişikliği fark etmiş mi?"

**2. Değişikliği göster:**
```bash
git diff
```

> 🧠 **Ne işe yarıyor?** "`git diff` son commit'ten bu yana neyin değiştiğini gösteriyor. Yani 'eski hali vs yeni hali' karşılaştırması."

> "Bakın terminalde: **kırmızı satır** (`-`) eski hali, **yeşil satır** (`+`) yeni hali. Git siz söylemeden biliyor neyin değiştiğini."

**3. Kaydet ve gönder:**
```bash
git add .
git commit -m "Başlık güncellendi"
git push
```

> "Bu üç komutu aklınıza kazıyın. Bundan sonra her değişiklikte bu üçlüyü yazacaksınız."

### 🖥️ Ekran geçişi: TERMİNAL → TARAYICI (GitHub)

> "Tarayıcıya dönüyorum, GitHub'daki repoyu yeniliyorum..."

**4. GitHub'da göster:**
> "Bakın, yeni commitimiz burada görünüyor. Commit mesajımız 'Başlık güncellendi' yazıyor. Dosyaya tıklarsanız değişikliği görebilirsiniz."

### ⚡ Önemli vurgu:
> "İş akışını aklınıza kazıyın: **Değiştir → Add → Commit → Push**. Bu döngüyü her gün yapacaksınız. Yazılımcıların günlük rutini bu."

```
  KOD YAZ/DEĞİŞTİR
        │
        ▼
    git add .          ← "Hazırla"
        │
        ▼
    git commit -m ""   ← "Kaydet"
        │
        ▼
    git push           ← "GitHub'a gönder"
        │
        ▼
  TEKRAR BAŞA DÖN 🔄
```

> 💡 "**Trick:** Terminalde yukarı ok tuşuna (↑) basarsanız önceki komutları geri getirir. Aynı komutları tekrar yazmak yerine ok tuşunu kullanın!"

---

## 📖 BÖLÜM 6 — Branch & Pull Request (21:00 – 25:00)

### 📦 Kavram Açıklaması: Branch (Dal) Nedir?

> "Şimdi çok önemli bir kavrama geliyoruz: **Branch**. Türkçesi **dal** demek."

> "Şöyle düşünün: Bir ağaç var, ana gövdesi `main` branch. Bu her zaman çalışan, stabil kod. Şimdi yeni bir özellik eklemek istiyorsunuz ama ana kodu bozma riskiniz var. Ne yaparsınız?"

> "Ağaçtan bir **dal** çıkartırsınız! Bu dalda istediğiniz kadar deneme yaparsınız. Çalışırsa ana gövdeye birleştirirsiniz. Çalışmazsa dalı keser atarsınız. Ana gövdeye hiç zarar gelmez."

```
  main (ana gövde)     →  Hep çalışan, stabil kod
       │
       ├── feature-1   →  Yeni özellik denemesi
       │
       ├── bugfix-1    →  Hata düzeltme denemesi
       │
       └── deneme      →  Kafana göre takıl 😄
```

> "Gerçek projelerde hiç kimse direkt `main` branch'e kod yazmaz. Neden? Çünkü `main` her zaman çalışan, stabil kod olmalı. Yeni bir özellik ekleyecekseniz ayrı bir dal (branch) açarsınız."

### 🖥️ Ekran geçişi: TARAYICI → TERMİNAL (VS Code)

> "Şimdi terminale geçiyorum. Yeni bir branch oluşturacağız."

### Canlı demo:

**1. Yeni branch oluştur:**
```bash
git checkout -b footer-ekle
```

> 🧠 **Ne işe yarıyor?**
> - `checkout` = geçiş yap demek
> - `-b` = yeni branch oluştur (b = branch)
> - `footer-ekle` = branch'in adı (istediğiniz ismi verebilirsiniz)

> "Şu an `main`'den ayrıldık. `footer-ekle` adında yeni bir dalda çalışıyoruz. Burada ne yaparsak yapalım, `main` etkilenmez."

> 💡 "**Trick:** Hangi branch'te olduğunuzu görmek için `git branch` yazın. Yıldızlı (*) olan aktif branch'iniz."

```bash
git branch
```

### 🖥️ Ekran geçişi: TERMİNAL → VS CODE (editör)

> "Şimdi editöre geçip bir değişiklik yapıyorum. `index.html`'e bir footer ekliyorum."

**2. `index.html`'e footer ekle** (kapanan `</div>`'den önce):
```html
<p class="credit">Bu proje Git dersi için yapılmıştır 🚀</p>
```

### 🖥️ Ekran geçişi: VS CODE (editör) → TERMİNAL

> "Terminale dönüyorum. Normal commit-push sürecimizi yapıyoruz."

**3. Commit & Push:**
```bash
git add .
git commit -m "Footer eklendi"
git push origin footer-ekle
```

> 🧠 **Dikkat:** "Bu sefer `git push origin footer-ekle` yazdık — çünkü bu yeni bir branch. GitHub'a 'bu branch'i de al' diyoruz."

### 🖥️ Ekran geçişi: TERMİNAL → TARAYICI (GitHub)

> "Şimdi **tarayıcıya geçiyorum**. GitHub'a bakıyoruz."

### 📦 Kavram Açıklaması: Pull Request (PR) Nedir?

> "Şimdi burada çok önemli bir kavram var: **Pull Request**, kısaca **PR**."

> "PR ne demek? Şöyle düşünün: Ben bir dalda çalıştım, değişikliklerimi yaptım. Şimdi diyorum ki 'Hey takım, bu değişiklikleri yaptım, bir bakar mısınız? Uygunsa ana koda birleştirelim.' İşte bu istek bir Pull Request."

> "İş yerlerinde kodunuzu direkt birleştirmezsiniz. Önce PR açarsınız, takım arkadaşınız kodunuzu **inceler** (buna **Code Review** denir), uygun görürse **onaylar**, sonra **merge** edilir (birleştirilir). Bu sayede hatalı kod canlıya çıkmaz."

**4. GitHub'da Pull Request aç:**

> 🖥️ *(TARAYICIDA — GitHub)* "Bakın GitHub'da sarı bir banner çıktı: **'Compare & pull request'**. Buna tıklıyorum."

- Açıklama yaz → **Create pull request**
- **Merge pull request** → **Confirm merge**

> "Tebrikler! Branch'teki değişikliklerimiz artık `main`'e birleştirildi."

### Tahtaya / ekrana yaz:
```
main ─────●─────●─────────────●───── (stabil kod)
                 \           /
 footer-ekle      ●────●────●  (yeni özellik)
                        ↑
             Pull Request açıldı
             Takım inceledi ✓
             Merge edildi (birleştirildi)
```

### 🖥️ Ekran geçişi: TARAYICI → TERMİNAL

> "Son olarak terminale dönüp `main` branch'e geri geçelim:"

```bash
git checkout main
git pull
```

> 🧠 "`git pull` merge edilen değişiklikleri GitHub'dan bilgisayarımıza çekiyor."

---

## 📖 BÖLÜM 7 — .gitignore ve README (25:00 – 27:00)

### 🖥️ Ekran geçişi: TERMİNAL → VS CODE (editör)

> "VS Code'a geçiyorum. Yeni dosya oluşturuyorum."

### `.gitignore` dosyası oluştur:
VS Code'da yeni dosya: `.gitignore`
```
node_modules/
.DS_Store
*.log
.env
```

> 🧠 **Ne işe yarıyor?** "Bu dosyada listelenen şeyler Git tarafından **tamamen görmezden** gelinir. Commit'e dahil edilmez, GitHub'a yüklenmez."

> "Özellikle şifre, API anahtarı gibi hassas bilgileri **asla** GitHub'a yüklemeyin! `.env` dosyasına yazıp `.gitignore`'a eklersiniz."

> ⚠️ **Gerçek hayat uyarısı:** "Bir keresinde bir geliştirici yanlışlıkla AWS anahtarlarını GitHub'a yükledi. Birkaç dakika içinde birisi bu anahtarları bulup binlerce dolarlık sunucu açtı. Bu yüzden `.gitignore` çok önemli!"

### `README.md` dosyası oluştur:
```markdown
# 📋 Yapılacaklar Listesi

Basit bir To-Do List web uygulaması.

## Özellikler
- Görev ekleme, silme, tamamlama
- Filtreleme (Tümü / Aktif / Tamamlanan)
- LocalStorage ile veri saklama

## Nasıl Çalıştırılır
1. Repoyu klonlayın: `git clone <repo-url>`
2. `index.html` dosyasını tarayıcıda açın
```

> 🧠 **README ne işe yarıyor?** "README, projenizin **vitrin camı**. GitHub'da reponuzu açan ilk kişi bunu görür. Projenin ne olduğunu, nasıl çalıştırılacağını anlatır. Her projede **mutlaka** olmalı."

### 🖥️ Ekran geçişi: VS CODE → TERMİNAL

> "Terminale geçiyorum. Commit ve push yapıyoruz — artık bu akışa alıştınız değil mi?"

### Commit & Push:
```bash
git add .
git commit -m ".gitignore ve README eklendi"
git push
```

---

## 📖 BÖLÜM 8 — GitHub Pages (27:00 – 29:00)

### 🖥️ Ekran geçişi: TERMİNAL → TARAYICI (GitHub)

> "Şimdi en eğlenceli kısma geldik! Projemizi **internete yayınlayacağız** — üstelik tamamen ücretsiz."

### Canlı demo:

> 🖥️ *(TARAYICIDA — GitHub repo sayfası)*

1. GitHub'da repo → **Settings** (⚙️ sağ üstte)
2. Sol menüde **Pages** → tıkla
3. Source: **Deploy from a branch**
4. Branch: **main** → Klasör: **/ (root)** → **Save**
5. 1 dakika bekle → Sayfayı yenile

> "Tebrikler, artık siteniz internette yayında! 🎉 Linki arkadaşlarınızla paylaşabilirsiniz."

> **URL formatı:** `https://ebrar.github.io/todo-app/`

### ⚡ Vurgu:
> "Bundan sonra `main`'e her push yaptığınızda site **otomatik güncellenir**. Kod değiştirin, push yapın, 1 dakika sonra site güncellenir. Bu **CI/CD** kavramının en basit hali — ileride iş hayatında çok duyacaksınız."

> 💡 "**Not:** GitHub Pages sadece statik siteler için çalışır (HTML, CSS, JS). Veritabanılı projeler için Vercel, Netlify gibi platformlar var."

---

## 📖 BÖLÜM 9 — Soru-Cevap (29:00 – 30:00)

### Sık gelen sorular ve cevapları:

---

**S: "Git ile GitHub aynı şey mi?"**
> "Hayır. Git bilgisayarınızdaki araç, GitHub internetteki platform. Git olmadan GitHub kullanamazsınız ama GitHub olmadan Git kullanabilirsiniz."

---

**S: "Her seferinde şifre mi girmem lazım?"**
> "GitHub artık şifre yerine token veya SSH key kullanıyor. Bir kere ayarlarsanız bir daha sormuyor. İlk dersten sonra bunu birlikte ayarlarız."

---

**S: "`git add .` yerine tek dosya ekleyebilir miyim?"**
> "Evet! `git add index.html` yazarsanız sadece o dosyayı ekler. Nokta (.) hepsini ekler."

---

**S: "Commit'i geri alabilir miyim?"**
> "Evet. `git revert` veya `git reset` komutları var. Ama şimdilik buna girmeyelim, temelleri öğrenelim önce."

---

**S: "Neden terminal kullanıyoruz, VS Code'da Git butonu var?"**
> "GUI araçları (VS Code Git paneli, GitHub Desktop) kolaylık sağlar ama altta aynı komutları çalıştırır. Komutları bilirseniz herhangi bir ortamda çalışabilirsiniz. Önce temeli öğrenin, sonra GUI kullanın."

---

**S: "Projemi private yapabilir miyim?"**
> "Evet. Repo oluştururken Private seçebilirsiniz. Sadece siz ve izin verdiğiniz kişiler görebilir."

---

**S: "Arkadaşımla aynı projede nasıl çalışırız?"**
> "Arkadaşınızı Collaborator olarak eklersiniz. O da `git clone` ile projeyi indirir. Her ikiniz de branch açar, PR gönderirsiniz. Bu konuyu ileri seviye derste göreceğiz."

---

**S: "Yanlışlıkla şifremi/token'ımı commit'ledim, ne yapayım?"**
> "Hemen GitHub'dan o token'ı iptal edin. Git geçmişinden silmek zordur çünkü eski commitlerde hâlâ görünür. Bu yüzden `.gitignore` ve `.env` dosyası çok önemli."

---

**S: "Branch ve main arasındaki fark ne?"**
> "`main` ana dal — her zaman çalışan kod burada durur. Branch ise yan dal — yeni bir özellik denemek için açarsınız. Deney başarılıysa main'e birleştirirsiniz, değilse silersiniz."

---

**S: "Merge conflict ne demek?"**
> "İki kişi aynı dosyanın aynı satırını değiştirdiğinde Git hangisini seçeceğini bilemez ve 'conflict' (çatışma) oluşur. Siz elle düzeltirsiniz. Ama bu ileri seviye bir konu, şimdilik karşılaşmazsınız."

---

## 📌 Dersi Bitirirken Söyleyeceğin Son Cümleler

> "Bugün öğrendiğiniz 5 temel komut:
> `git init` · `git add` · `git commit` · `git push` · `git checkout -b`
>
> Bu 5 komutla günlük ihtiyacınızın %90'ını karşılarsınız. Geri kalanını zamanla öğreneceksiniz. Önemli olan **her gün pratik yapmak**."

> "Bu hafta herkes bir GitHub hesabı açsın ve bu projeyi kendi hesabına yüklesin. Gelecek hafta kontrol edeceğim. 😄"

---

## 🗂️ Komut Özeti (Öğrencilere Dağıtılabilir)

```
┌─────────────────────────────────────────────────────────────────┐
│              GIT KOMUT CHEAT SHEET — Ebrar'ın Dersi             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  TEMEL KOMUTLAR                                                 │
│  ─────────────                                                  │
│  git init              → Git'i başlat (1 kere)                  │
│  git status            → Durumu gör (sık kullan!)               │
│  git add .             → Tüm dosyaları hazırla                  │
│  git add dosya.txt     → Tek dosya hazırla                      │
│  git commit -m "mesaj" → Kaydet (anlamlı mesaj yaz!)            │
│  git log --oneline     → Commit geçmişini gör                   │
│  git diff              → Neyin değiştiğini gör                  │
│                                                                 │
│  GITHUB KOMUTLARI                                               │
│  ────────────────                                               │
│  git remote add origin <url> → GitHub'ı bağla                   │
│  git push              → GitHub'a gönder                        │
│  git pull              → GitHub'dan çek                         │
│  git clone <url>       → Repoyu bilgisayara indir               │
│                                                                 │
│  BRANCH KOMUTLARI                                               │
│  ────────────────                                               │
│  git branch            → Branch listesini gör                   │
│  git checkout -b <ad>  → Yeni branch oluştur + geç              │
│  git checkout main     → main branch'e geri dön                 │
│  git merge <branch>    → Branch'i birleştir                     │
│                                                                 │
│  GÜNLÜK DÖNGÜ                                                   │
│  ────────────                                                   │
│  git add . → git commit -m "mesaj" → git push                   │
│                                                                 │
│  FAYDALI TRICKLERİ                                              │
│  ────────────────                                               │
│  ↑ (yukarı ok)   → Önceki komutu geri getir                    │
│  Ctrl + `        → VS Code'da terminal aç/kapat                │
│  Tab tuşu        → Komut/dosya adı otomatik tamamlama          │
│  cls (Windows)   → Terminali temizle                            │
│  clear (Mac)     → Terminali temizle                            │
│                                                                 │
│  ⚠️ UNUTMA: Terminali her zaman proje klasöründe aç!           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

> **💡 İpucu:** Bu dosyayı dersten önce bir kez baştan sona oku ve komutları kendi bilgisayarında dene. Canlı demoda takılmamak için en az bir kez prova yap!
