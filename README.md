# futbrowser.cloud

fut-browser masaüstü uygulamasının indirme sitesi (Vue 3 + Vite, TR/EN). Site GitHub Pages'te yayınlanır.

İndirmek için ücretsiz üyelik gerekir: ziyaretçi Google ile giriş yapar, site `futbrowser-api`'den kısa ömürlü bir indirme adresi alır. Kurulum dosyaları gizli uygulama reposunun (`ersoyodabas/fut-browser`) Releases bölümünde durur ve doğrudan herkese açık değildir.

```
Site (Pages) ──Google ID token──► futbrowser-api (Coolify, .NET 10 + PostgreSQL)
                                     │ kullanıcı kaydı, JWT
     ◄──── imzalı GitHub adresi ─────┤ POST /api/downloads/{mac|win}
                                     │
Uygulama ── POST /api/updates/check ─┘ sürüm takibi, zorunlu güncelleme
```

## Geliştirme

```bash
npm install
npm run dev       # http://localhost:5173 (production API: api.futbrowser.cloud)
npm run dev:local # http://localhost:5173, yerel API'ye bağlanır (http://localhost:5080, bkz. .env.localapi)
npm run build     # dist/
```

| Dosya | Görev |
|---|---|
| `src/config.js` | API adresi ve Google Client ID (`VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID` ile değiştirilebilir) |
| `src/api.js` | API çağrıları; oturum token'ı localStorage'da (`futbrowser.token`) |
| `src/composables/useAuth.js` | Google ile giriş, oturum, yönetici bilgisi |
| `src/composables/useDownload.js` | İmzalı indirme adresini alıp indirmeyi başlatır |
| `src/composables/useRelease.js` | Son sürüm no, tarih, dosya boyutu |
| `src/components/GoogleButton.vue` | Google Identity Services butonu |
| `src/components/AppLogin.vue` | Masaüstü uygulamasının Google girişi (`#/app-login`): üye onaylayınca API'den tek kullanımlık kod alır ve tarayıcıyı uygulamanın yerel adresine (`http://127.0.0.1:<port>/callback`) yönlendirir |
| `src/components/HeroSection.vue`, `HeroArt.vue` | Vitrin: hareketli SVG sahne (4 hesap paneli: kadro, görev, pazar, ödül) |
| `src/components/UiIcon.vue` | Özgün SVG ikonlar (EA görseli veya logosu kullanılmaz) |
| `src/site.css` | Ana sayfanın koyu stadyum teması (yalnızca `.site` içinde) |
| `src/reveal.js` | Bölümleri ekrana girerken canlandırır (azaltılmış hareket ayarına uyar) |
| `src/components/admin/` | Yönetim paneli (`#/admin`): sol menü; Genel bakış, Üyeler (`#/admin/users`), Sürümler (`#/admin/releases`) |
| `src/i18n/tr.json`, `en.json` | Tüm metinler |
| `public/privacy/index.html` | Gizlilik politikası (kaynağı: uygulama reposundaki `docs/index.html`) |
| `.github/workflows/pages.yml` | `main`'e her push'ta derler ve Pages'e yayınlar |

Yönetim paneli yalnızca veritabanında rolü `admin` olan üyelere açılır. API'deki `Admin__Emails` listesindeki e-postalar açılışta ve girişte otomatik olarak `admin` yapılır. Diğer üyeler panelde **Üyeler** sayfasından yönetici yapılabilir. Kendi yetkini kaldıramazsın ve en az bir yönetici kalmak zorundadır.

## Yeni sürüm ve zorunlu güncelleme

1. Uygulama reposunda `package.json` sürümünü yükselt, commit'le, `git tag v0.2.0 && git push origin main v0.2.0`.
2. **release** workflow'u dosyaları uygulama reposunun Releases bölümüne yükler. `RELEASE_API_KEY` secret'ı tanımlıysa sürümü API'ye de kaydeder.
3. Sitede `#/admin` → Sürümler. Sürüm burada değilse **Sürüm ekle** ile ekle. Notları yaz.
4. Zorunlu yapmak için **Zorunlu**'yu işaretle. Daha eski sürümdeki tüm uygulamalar bir sonraki kontrolde (açılışta, bilgisayar uykudan uyanınca ya da en geç 3 saat içinde) kilitlenir. Kilit, kullanıcı internete bağlı olmasa da son bilinen bilgiyle devam eder.

## Alan adı (Hostinger, futbrowser.cloud)

1. hPanel → DNS kayıtları:

   | Tür | Ad | Değer |
   |---|---|---|
   | A | @ | 185.199.108.153, .109.153, .110.153, .111.153 |
   | CNAME | www | ersoyodabas.github.io |
   | A | api | 141.136.36.71 (Coolify VPS) |

2. GitHub → profil Settings → Pages → **Add a domain** → TXT ile doğrula. Bu reponun Settings → Pages → Custom domain `futbrowser.cloud` → **Enforce HTTPS**.
3. Coolify → futbrowser-api → Domains: `https://api.futbrowser.cloud`. Ardından `Site__DownloadPage=https://futbrowser.cloud/#download` yap ve yeniden dağıt.
4. `src/config.js` içindeki API adresini, uygulamadaki `updater.js` `DEFAULT_API_URL` değerini ve release.yml'deki `FUT_API_URL`'i `https://api.futbrowser.cloud` yap.
5. Google Cloud → futbrowser → Clients → Web client: `https://futbrowser.cloud` kaynağının ekli olduğunu kontrol et.

## Gizlilik politikasını güncelleme

Uygulama reposundaki `docs/index.html` dosyasını düzenle, `public/privacy/index.html` olarak buraya kopyala ve push et.
