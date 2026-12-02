// Kurulum dosyaları bu public reponun GitHub Releases bölümünde durur.
// Uygulama reposundaki release.yml her sürümde dosyaları bu SABİT adlarla yükler;
// "releases/latest/download/<ad>" her zaman en son sürüme yönlenir, bu yüzden site sürüm değişince güncellenmez.
export const REPO = 'ersoyodabas/futbrowser.com';

const latest = (file) => `https://github.com/${REPO}/releases/latest/download/${file}`;

export const DOWNLOADS = {
  mac: {
    file: 'fut-browser-mac-universal.dmg',
    url: latest('fut-browser-mac-universal.dmg'),
  },
  win: {
    file: 'fut-browser-windows-setup.exe',
    url: latest('fut-browser-windows-setup.exe'),
  },
};

export const RELEASES_PAGE = `https://github.com/${REPO}/releases`;
export const LATEST_RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;
