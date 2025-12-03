<template>
  <div class="d-flex justify-center">
    <hr
      v-for="i in count"
      :key="i"
      :class="current === i ? 'active' : 'divider'"
      @click="stepTo(i)">
  </div>
</template>
<script setup>
import { useRoute, useRouter } from 'vue-router'
const router = useRouter()
const route = useRoute()
const props = defineProps({
  count: {
    type: Number,
    default: 4
  },
  current: {
    type: Number,
    default: 1
  }
})
const emit = defineEmits(['change'])
const stepTo = (args) => {
  if(args > props.current) return
  const queryParams = `verificationCode=${route.query.verificationCode}&otp=${route.query.otp}`
  const step = args === 1
    ? 'sign-up'
    : args === 2
     ? 'set-password'
     : args === 3
      ? `business-type?${queryParams}`
      : `set-id-number?${queryParams}`
  emit('change')
  router.push(`/${step}`)
}
</script>
<style scoepd lang="scss">
.active {
  width: 60px;
  margin: 4px;
  border-top: 4px solid rgb(var(--v-theme-primary));
}
.divider {
  width: 30px;
  margin: 4px;
  border-top: 3px solid rgb(var(--v-theme-light-gray));
  cursor: pointer;
}
</style>