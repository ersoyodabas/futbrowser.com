<script setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { api } from '../../api.js';
import { useFormat } from '../../composables/useFormat.js';

// Sürümler ve zorunlu güncelleme. "Zorunlu" işaretlenen sürümden eski uygulamalar kilitlenir.
const { t } = useI18n();
const { fmtDate } = useFormat();
const releases = ref([]);
const error = ref('');
const saving = ref(null);
const form = ref({ version: '', notes: '', mandatory: false });

async function load() {
  error.value = '';
  try {
    releases.value = await api('/api/admin/releases');
  } catch (e) {
    error.value = e.message;
  }
}

async function update(r, patch) {
  saving.value = r.id;
  try {
    Object.assign(r, await api(`/api/admin/releases/${r.id}`, { method: 'PUT', body: patch }));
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

onMounted(load);
</script>

<template>
  <header class="admin-head">
    <div>
      <h1>{{ t('admin.nav.releases') }}</h1>
      <p class="muted">{{ t('admin.releasesHelp') }}</p>
    </div>
    <button type="button" class="btn btn--ghost-dark" @click="load">{{ t('admin.refresh') }}</button>
  </header>
  <p class="form-error" v-if="error">{{ error }}</p>

  <section class="card card--flush">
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
        <tr v-if="!releases.length"><td colspan="6" class="muted">{{ t('admin.empty') }}</td></tr>
      </tbody>
    </table>
  </section>

  <section class="card">
    <form class="add-release" @submit.prevent="addRelease">
      <h2>{{ t('admin.addRelease') }}</h2>
      <p class="muted">{{ t('admin.addReleaseHelp') }}</p>
      <input v-model="form.version" class="input" :placeholder="t('admin.versionPlaceholder')" required pattern="v?\d+(\.\d+){0,2}" />
      <textarea v-model="form.notes" class="input" rows="3" :placeholder="t('admin.notesPlaceholder')"></textarea>
      <label><input type="checkbox" v-model="form.mandatory" /> {{ t('admin.mandatoryLabel') }}</label>
      <button type="submit" class="btn btn--primary">{{ t('admin.save') }}</button>
    </form>
  </section>
</template>
