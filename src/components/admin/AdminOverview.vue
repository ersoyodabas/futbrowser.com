<script setup>
import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { api } from '../../api.js';
import { useFormat } from '../../composables/useFormat.js';

// Genel bakış: üye, indirme ve kurulum sayıları; sürüme göre aktif kurulumlar; son üyeler.
const { t } = useI18n();
const { fmtDate } = useFormat();
const stats = ref(null);
const releases = ref([]);
const error = ref('');
const latestVersion = computed(() => releases.value.find((r) => r.isPublished)?.version);

async function load() {
  error.value = '';
  try {
    [stats.value, releases.value] = await Promise.all([api('/api/admin/stats'), api('/api/admin/releases')]);
  } catch (e) {
    error.value = e.message;
  }
}
onMounted(load);
</script>

<template>
  <header class="admin-head">
    <h1>{{ t('admin.nav.overview') }}</h1>
    <button type="button" class="btn btn--ghost-dark" @click="load">{{ t('admin.refresh') }}</button>
  </header>
  <p class="form-error" v-if="error">{{ error }}</p>

  <template v-if="stats">
    <section class="tiles">
      <div class="tile"><b>{{ stats.users }}</b><span>{{ t('admin.users') }}</span><small>+{{ stats.usersLast7Days }} {{ t('admin.last7') }}</small></div>
      <div class="tile"><b>{{ stats.downloads }}</b><span>{{ t('admin.downloads') }}</span></div>
      <div class="tile"><b>{{ stats.activeInstalls30Days }}</b><span>{{ t('admin.activeInstalls') }}</span><small>{{ stats.installs }} {{ t('admin.totalInstalls') }}</small></div>
      <div class="tile"><b>{{ stats.appUsers30Days ?? 0 }}</b><span>{{ t('admin.appUsers') }}</span></div>
      <div class="tile"><b>{{ latestVersion || '—' }}</b><span>{{ t('admin.latest') }}</span></div>
    </section>

    <div class="admin-grid">
      <section class="card">
        <h2>{{ t('admin.byVersion') }}</h2>
        <table>
          <thead><tr><th>{{ t('admin.version') }}</th><th>{{ t('admin.platform') }}</th><th>{{ t('admin.count') }}</th></tr></thead>
          <tbody>
            <tr v-for="row in stats.activeByVersion" :key="row.version + row.platform">
              <td>{{ row.version }}</td><td>{{ row.platform }}</td><td>{{ row.count }}</td>
            </tr>
            <tr v-if="!stats.activeByVersion.length"><td colspan="3" class="muted">{{ t('admin.empty') }}</td></tr>
          </tbody>
        </table>
      </section>

      <section class="card">
        <div class="card__head">
          <h2>{{ t('admin.recentUsers') }}</h2>
          <a class="link-btn" href="#/admin/users">{{ t('admin.viewAll') }}</a>
        </div>
        <table>
          <thead><tr><th>{{ t('admin.email') }}</th><th>{{ t('admin.joined') }}</th></tr></thead>
          <tbody>
            <tr v-for="u in stats.recentUsers" :key="u.email">
              <td>{{ u.name || u.email }}<small class="cell-sub" v-if="u.name">{{ u.email }}</small></td>
              <td>{{ fmtDate(u.createdAt) }}</td>
            </tr>
            <tr v-if="!stats.recentUsers.length"><td colspan="2" class="muted">{{ t('admin.empty') }}</td></tr>
          </tbody>
        </table>
      </section>
    </div>
  </template>
  <p v-else-if="!error" class="muted">{{ t('admin.loading') }}</p>
</template>
