// API (Coolify'da çalışan .NET API) ve Google girişi ayarları. Derlemede VITE_API_URL / VITE_GOOGLE_CLIENT_ID ile değiştirilebilir.
// Kurulum dosyaları private uygulama reposunun Releases'ında durur; indirme adresini yalnızca giriş yapmış üyelere API verir.
export const API_URL = (import.meta.env.VITE_API_URL || 'https://futbrowser-api.141.136.36.71.sslip.io').replace(/\/+$/, '');
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '544282354056-37iehcetu2kk6a9bthnsqhivv7lce9j8.apps.googleusercontent.com';

export const PLATFORMS = ['mac', 'win'];
