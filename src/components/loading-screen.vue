<template>
<v-img
  cover
  src="/v2/login.gif" />
</template>
<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
const router = useRouter()
onMounted(() => {
  setTimeout(() => {
    router.push('/sign-up')
  }, 3000)
})
</script>
