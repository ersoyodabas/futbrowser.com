<script setup>
// FutBrowser logo kilidi: uygulama simgesi + eğik, kalın spor yazısı. Özgün tasarım; EA / FC logolarına
// benzetilmez (marka hakları yeniden çizimde de geçerlidir).
defineProps({ size: { type: String, default: 'md' } });
const base = import.meta.env.BASE_URL;
</script>

<template>
  <div class="lockup" :class="`lockup--${size}`" role="img" aria-label="FutBrowser">
    <img class="lockup__icon" :src="`${base}favicon.svg`" alt="" width="64" height="64" />
    <span class="lockup__words" aria-hidden="true">
      <b class="lockup__name">FUT<span>BROWSER</span></b>
      <i class="lockup__tag">MULTI WEB APP</i>
    </span>
  </div>
</template>

<style>
.lockup {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  user-select: none;
}

.lockup__icon {
  width: 64px;
  height: 64px;
  filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.35));
}

.lockup__words {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transform: skewX(-12deg);
  line-height: 1;
}

.lockup__name {
  font-size: 34px;
  font-weight: 900;
  letter-spacing: -0.03em;
}

.lockup__name span {
  background: linear-gradient(135deg, #c6fdfe 0%, #f3fbfc 40%, #e0d7fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.lockup__tag {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 5px;
  font-style: normal;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.26em;
  color: #b4fcd3;
}

.lockup__tag::before {
  content: "";
  width: 18px;
  height: 3px;
  border-radius: 2px;
  background: currentColor;
}

.lockup--sm .lockup__icon {
  width: 46px;
  height: 46px;
}

.lockup--sm .lockup__name {
  font-size: 25px;
}

.lockup--sm .lockup__tag {
  font-size: 9px;
}
</style>
