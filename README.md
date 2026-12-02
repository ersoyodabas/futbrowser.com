# futbrowser.com

fut-browser masaüstü uygulamasının indirme sitesi (Vue 3 + Vite, TR/EN). GitHub Pages üzerinde yayınlanır; kurulum dosyaları bu reponun **Releases** bölümünde durur.

Uygulamanın kaynak kodu ayrı ve gizli bir repodadır (`ersoyodabas/fut-browser`). O reponun `release.yml` workflow'u her `v*` etiketinde dosyaları derleyip buraya yükler.

## Geliştirme

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/
npm run preview   # derlenmiş siteyi yerelde aç
```

| Dosya | Görev |
|---|---|
| `src/config.js` | Repo adı ve indirme dosyalarının sabit adları |
| `src/i18n/tr.json`, `en.json` | Tüm metinler |
| `src/components/` | Sayfa bölümleri (NavBar, Hero, Features, Download, Install, Faq, Footer) |
| `src/composables/usePlatform.js` | Ziyaretçinin sistemini (macOS / Windows) tanır |
| `src/composables/useRelease.js` | GitHub API'den son sürüm no, tarih ve dosya boyutu (yalnızca bilgi; butonlar buna bağlı değil) |
| `public/privacy/index.html` | Gizlilik politikası (kaynağı: uygulama reposundaki `docs/index.html`) |
| `public/CNAME` | Özel alan adı |
| `.github/workflows/pages.yml` | `main`'e her push'ta derler ve Pages'e yayınlar |

İndirme butonları `https://github.com/ersoyodabas/futbrowser.com/releases/latest/download/<dosya>` adresini kullanır. Bu adres her zaman en son sürüme yönlenir, bu yüzden yeni sürümde sitede bir şey değiştirmek gerekmez.

## İlk kurulum (bir kez)

1. **Pages:** bu reponun Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. **Token:** GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
   - Repository access: **Only select repositories** → `ersoyodabas/futbrowser.com`
   - Permissions → Repository permissions → **Contents: Read and write**
   - Token'ı uygulama reposuna (`ersoyodabas/fut-browser`) Settings → Secrets and variables → Actions → **New repository secret** ile `SITE_REPO_TOKEN` adıyla ekle.
3. **Alan adı (Hostinger):** yalnızca alan adı yeterli, hosting paketi gerekmez. hPanel → Domains → futbrowser.com → **DNS / Nameservers** → DNS kayıtları:

   | Tür | Ad | Değer |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | ersoyodabas.github.io |

   Hostinger'ın `@` ve `www` için varsayılan A/CNAME (park sayfası) kayıtlarını sil.
4. **Alan adı doğrulama (önerilir):** GitHub → profil Settings → Pages → **Add a domain** → `futbrowser.com`. Verilen TXT kaydını Hostinger DNS'ine ekle, ardından **Verify**'a tıkla. Böylece başkası alan adını kendi Pages sitesine bağlayamaz.
5. Bu reponun Settings → Pages → **Custom domain** → `futbrowser.com` → Save. DNS yayılınca (birkaç dakikadan 24 saate kadar) **Enforce HTTPS**'i işaretle.
6. Actions → **pages** → Run workflow. Alan adı bağlandıktan sonra site `/` yolu ile yeniden derlenir.

Alan adı bağlanana kadar site `https://ersoyodabas.github.io/futbrowser.com/` adresinde çalışır.

## Yeni sürüm yayınlama

Uygulama reposunda:

```bash
# package.json'daki "version" alanını güncelle (ör. 0.2.0), commit'le, sonra:
git tag v0.2.0
git push origin main v0.2.0
```

Actions'ta **release** workflow'u çalışır. Bitince bu repoda `v0.2.0` adlı bir Release açılır ve site otomatik olarak yeni sürümü indirtir.

## Gizlilik politikasını güncelleme

Uygulama reposundaki `docs/index.html` dosyasını düzenle, sonra `public/privacy/index.html` olarak buraya kopyala ve push et.
