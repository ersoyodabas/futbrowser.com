<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { api } from '../../api.js';
import { useAuth } from '../../composables/useAuth.js';
import { useFormat } from '../../composables/useFormat.js';

// Üyeler: arama, rol filtresi, sıralama, sayfalama ve rol değiştirme.
const { t } = useI18n();
const { user: me } = useAuth();
const { fmtDate } = useFormat();

const search = ref('');
const role = ref('');
const sort = ref('joined');
const page = ref(1);
const pageSize = 25;
const data = ref(null);
const loading = ref(false);
const error = ref('');
const saving = ref(null);

const pages = computed(() => (data.value ? Math.max(1, Math.ceil(data.value.total / data.value.pageSize)) : 1));

async function load() {
  loading.value = true;
  error.value = '';
  const q = new URLSearchParams({ page: String(page.value), pageSize: String(pageSize), sort: sort.value });
  if (search.value.trim()) q.set('search', search.value.trim());
  if (role.value) q.set('role', role.value);
  try {
    data.value = await api(`/api/admin/users?${q}`);
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

let timer = null;
watch(search, () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    page.value = 1;
    load();
  }, 300);
});
watch([role, sort], () => {
  page.value = 1;
  load();
});
watch(page, load);
onMounted(load);

async function changeRole(u, next) {
  if (next === u.role) return;
  const key = next === 'admin' ? 'admin.confirmMakeAdmin' : 'admin.confirmRemoveAdmin';
  if (!window.confirm(t(key, { email: u.email }))) {
    data.value = { ...data.value }; // seçimi geri al
    return;
  }
  saving.value = u.id;
  error.value = '';
  try {
    const res = await api(`/api/admin/users/${u.id}/role`, { method: 'PUT', body: { role: next } });
    u.role = res.role;
    data.value.admins += next === 'admin' ? 1 : -1;
  } catch (e) {
    error.value = e.message;
    data.value = { ...data.value };
  } finally {
    saving.value = null;
  }
}
</script>

<template>
  <header class="admin-head">
    <div>
      <h1>{{ t('admin.nav.users') }}</h1>
      <p class="muted" v-if="data">{{ t('admin.membersSummary', { total: data.total, admins: data.admins }) }}</p>
    </div>
    <button type="button" class="btn btn--ghost-dark" @click="load">{{ t('admin.refresh') }}</button>
  </header>

  <div class="toolbar">
    <input v-model="search" type="search" class="input" :placeholder="t('admin.searchPlaceholder')" :aria-label="t('admin.searchPlaceholder')" />
    <select v-model="role" class="input" :aria-label="t('admin.role')">
      <option value="">{{ t('admin.roleAll') }}</option>
      <option value="member">{{ t('admin.roles.member') }}</option>
      <option value="admin">{{ t('admin.roles.admin') }}</option>
    </select>
    <select v-model="sort" class="input" :aria-label="t('admin.sortBy')">
      <option value="joined">{{ t('admin.sort.joined') }}</option>
      <option value="lastLogin">{{ t('admin.sort.lastLogin') }}</option>
      <option value="logins">{{ t('admin.sort.logins') }}</option>
      <option value="lastApp">{{ t('admin.sort.lastApp') }}</option>
      <option value="email">{{ t('admin.sort.email') }}</option>
    </select>
  </div>

  <p class="form-error" v-if="error">{{ error }}</p>

  <section class="card card--flush" :class="{ 'is-loading': loading }">
    <table class="members">
      <thead>
        <tr>
          <th>{{ t('admin.member') }}</th>
          <th>{{ t('admin.role') }}</th>
          <th>{{ t('admin.joined') }}</th>
          <th>{{ t('admin.lastLogin') }}</th>
          <th class="num">{{ t('admin.logins') }}</th>
          <th class="num">{{ t('admin.downloads') }}</th>
          <th>{{ t('admin.lastApp') }}</th>
        </tr>
      </thead>
      <tbody v-if="data">
        <tr v-for="u in data.items" :key="u.id">
          <td>
            <div class="member-cell">
              <img v-if="u.pictureUrl" :src="u.pictureUrl" alt="" width="32" height="32" referrerpolicy="no-referrer" />
              <span v-else class="avatar">{{ (u.name || u.email).charAt(0).toUpperCase() }}</span>
              <div>
                <b>{{ u.name || '—' }}</b>
                <small>{{ u.email }}<em v-if="me && u.id === me.id" class="you"> · {{ t('admin.you') }}</em></small>
              </div>
            </div>
          </td>
          <td>
            <select
              class="role-select"
              :class="`role-select--${u.role}`"
              :value="u.role"
              :disabled="saving === u.id || (me && u.id === me.id)"
              @change="changeRole(u, $event.target.value)"
            >
              <option value="member">{{ t('admin.roles.member') }}</option>
              <option value="admin">{{ t('admin.roles.admin') }}</option>
            </select>
          </td>
          <td>{{ fmtDate(u.createdAt) }}</td>
          <td>{{ fmtDate(u.lastLoginAt) }}</td>
          <td class="num">{{ u.loginCount }}</td>
          <td class="num">{{ u.downloads }}</td>
          <td :title="u.appSessions ? `${t('admin.appSessions')}: ${u.appSessions}` : undefined">
            <template v-if="u.lastAppSeenAt">{{ fmtDate(u.lastAppSeenAt) }}<small v-if="u.appVersion" class="muted"> · v{{ u.appVersion }}</small></template>
            <span v-else class="muted">—</span>
          </td>
        </tr>
        <tr v-if="!data.items.length"><td colspan="7" class="muted">{{ t('admin.noMembers') }}</td></tr>
      </tbody>
    </table>
  </section>

  <nav class="pager" v-if="data && pages > 1">
    <button type="button" class="btn btn--ghost-dark" :disabled="page <= 1" @click="page--">{{ t('admin.prev') }}</button>
    <span>{{ t('admin.pageOf', { page, pages }) }}</span>
    <button type="button" class="btn btn--ghost-dark" :disabled="page >= pages" @click="page++">{{ t('admin.next') }}</button>
  </nav>
</template>
