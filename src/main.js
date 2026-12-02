import { createApp } from 'vue';
import App from './App.vue';
import { i18n, syncDocument } from './i18n/index.js';
import './style.css';
import './site.css';
import { observeReveal } from './reveal.js';

createApp(App).use(i18n).mount('#app');
syncDocument();
observeReveal();
