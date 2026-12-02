<script setup>
import { ref, onMounted, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { api } from '../api.js';
import { useAuth } from '../composables/useAuth.js';
import GoogleButton from './GoogleButton.vue';

// Yönetici paneli (#/admin): kullanıcı ve kurulum istatistikleri, sürümler, zorunlu güncelleme.
const { t, locale } = useI18n();
const { isLoggedIn, isAdmin, ready } = useAuth();

const stats = ref(null);
const releases = ref([]);
const error = ref('');
const saving = ref(null);
const form = ref({ version: '', notes: '', mandatory: false });

const fmtDate = (d) => (d ? new Date(d).toLocaleString(locale.value === 'tr' ? 'tr-TR' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' }) : '—');
const latestVersion = computed(() => releases.value.find((r) => r.isPublished)?.version);

async function load() {
  error.value = '';
  try {
    [stats.value, releases.value] = await Promise.all([api('/api/admin/stats'), api('/api/admin/releases')]);
  } catch (e) {
    error.value = e.message;
  }
}

async function update(r, patch) {
  saving.value = r.id;
  try {
    const updated = await api(`/api/admin/releases/${r.id}`, { method: 'PUT', body: patch });
    Object.assign(r, updated);
  } catch (e) {
    error.value = e.message;
  } finally {
    saving.value = null;
  }
}

async function toggleMandatory(r) {
  const next = !r.isMandatory;
  if (next && !window.confirm(t('admin.confirmMandatory', { version: r.version }))) return;
  await update(r, { mandatory: next });
}

async function remove(r) {
  if (!window.confirm(t('admin.confirmDelete', { version: r.version }))) return;
  try {
    await api(`/api/admin/releases/${r.id}`, { method: 'DELETE' });
    releases.value = releases.value.filter((x) => x.id !== r.id);
  } catch (e) {
    error.value = e.message;
  }
}

async function addRelease() {
  if (!form.value.version.trim()) return;
  if (form.value.mandatory && !window.confirm(t('admin.confirmMandatory', { version: form.value.version }))) return;
  try {
    await api('/api/admin/releases', {
      method: 'POST',
      body: { version: form.value.version.trim(), notes: form.value.notes, mandatory: form.value.mandatory, published: true },
    });
    form.value = { version: '', notes: '', mandatory: false };
    await load();
  } catch (e) {
    error.value = e.message;
  }
}

onMounted(() => {
  if (isAdmin.value) load();
});
</script>

<template>
  <main class="admin container">
    <h1>{{ t('admin.title') }}</h1>

    <div v-if="ready && !isLoggedIn" class="signin">
      <p>{{ t('admin.loginRequired') }}</p>
      <GoogleButton />
    </div>
    <p v-else-if="ready && !isAdmin" class="form-error">{{ t('admin.notAdmin') }}</p>

    <template v-else-if="isAdmin">
      <p class="form-error" v-if="error">{{ error }}</p>
      <button type="button" class="link-btn" @click="load">{{ t('admin.refresh') }}</button>

      <section class="tiles" v-if="stats">
        <div class="tile"><b>{{ stats.users }}</b><span>{{ t('admin.users') }}</span><small>+{{ stats.usersLast7Days }} {{ t('admin.last7') }}</small></div>
        <div class="tile"><b>{{ stats.downloads }}</b><span>{{ t('admin.downloads') }}</span></div>
        <div class="tile"><b>{{ stats.activeInstalls30Days }}</b><span>{{ t('admin.activeInstalls') }}</span><small>{{ stats.installs }} {{ t('admin.totalInstalls') }}</small></div>
        <div class="tile"><b>{{ latestVersion || '—' }}</b><span>{{ t('admin.latest') }}</span></div>
      </section>

      <section class="card" v-if="stats">
        <h2>{{ t('admin.byVersion') }}</h2>
        <table>
          <thead><tr><th>{{ t('admin.version') }}</th><th>{{ t('admin.platform') }}</th><th>{{ t('admin.count') }}</th></tr></thead>
          <tbody>
            <tr v-for="row in stats.activeByVersion" :key="row.version + row.platform">
              <td>{{ row.version }}</td><td>{{ row.platform }}</td><td>{{ row.count }}</td>
            </tr>
            <tr v-if="!stats.activeByVersion.length"><td colspan="3">{{ t('admin.empty') }}</td></tr>
          </tbody>
        </table>
      </section>

      <section class="card">
        <h2>{{ t('admin.releases') }}</h2>
        <p class="muted">{{ t('admin.releasesHelp') }}</p>
        <table>
          <thead>
            <tr><th>{{ t('admin.version') }}</th><th>{{ t('admin.notes') }}</th><th>{{ t('admin.published') }}</th><th>{{ t('admin.mandatory') }}</th><th>{{ t('admin.date') }}</th><th></th></tr>
          </thead>
          <tbody>
            <tr v-for="r in releases" :key="r.id" :class="{ 'row--mandatory': r.isMandatory }">
              <td><b>{{ r.version }}</b></td>
              <td><textarea :value="r.notes" rows="2" @change="update(r, { notes: $event.target.value })"></textarea></td>
              <td><input type="checkbox" :checked="r.isPublished" :disabled="saving === r.id" @change="update(r, { published: $event.target.checked })" /></td>
              <td><input type="checkbox" :checked="r.isMandatory" :disabled="saving === r.id" @click.prevent="toggleMandatory(r)" /></td>
              <td>{{ fmtDate(r.publishedAt) }}</td>
              <td><button type="button" class="link-btn danger" @click="remove(r)">{{ t('admin.delete') }}</button></td>
            </tr>
          </tbody>
        </table>

        <form class="add-release" @submit.prevent="addRelease">
          <h3>{{ t('admin.addRelease') }}</h3>
          <p class="muted">{{ t('admin.addReleaseHelp') }}</p>
          <input v-model="form.version" :placeholder="t('admin.versionPlaceholder')" required pattern="v?\d+(\.\d+){0,2}" />
          <textarea v-model="form.notes" rows="3" :placeholder="t('admin.notesPlaceholder')"></textarea>
          <label><input type="checkbox" v-model="form.mandatory" /> {{ t('admin.mandatoryLabel') }}</label>
          <button type="submit" class="btn btn--primary">{{ t('admin.save') }}</button>
        </form>
      </section>

      <section class="card" v-if="stats">
        <h2>{{ t('admin.recentUsers') }}</h2>
        <table>
          <thead><tr><th>{{ t('admin.email') }}</th><th>{{ t('admin.name') }}</th><th>{{ t('admin.joined') }}</th><th>{{ t('admin.lastLogin') }}</th><th>{{ t('admin.downloads') }}</th></tr></thead>
          <tbody>
            <tr v-for="u in stats.recentUsers" :key="u.email">
              <td>{{ u.email }}</td><td>{{ u.name }}</td><td>{{ fmtDate(u.createdAt) }}</td><td>{{ fmtDate(u.lastLoginAt) }}</td><td>{{ u.downloads }}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </template>
  </main>
</template>
