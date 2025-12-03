<template>
  <BaseButton
    variant="text"
    color="black"
    size="small"
    icon
    @click="$emit('to-cart')">
    <template #default>
      <v-badge
        v-if="badge"
        :class="cartIcon"
        color="error">
        <template #badge>
          <div class="size-14">{{ badge }}</div>
        </template>
        <img
          width="80%"
          :src="`/navigation/cart-${color}.svg`" />
      </v-badge>
      <img
        v-else
        width="80%"
        :src="`/navigation/cart-${color}.svg`" />
    </template>
  </BaseButton>
</template>
<script setup>
import BaseButton from '@/components/reusables/BaseButton.vue'
import { watch, computed, ref } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const props = defineProps({
  badge: [Number, String],
  scrollCount: [Number, String]
})
const isCartAdded = ref(false)
watch(() => props.badge, () => {
  isCartAdded.value = true
  setTimeout(() => {
    isCartAdded.value = false
  }, 2000)
})
const color = computed(() => {
  return props.scrollCount > 0 
    ? 'black'
    : route.name === 'Product Details'
      ? 'black'
      : 'white'
})
const cartIcon = computed(() => {
  return { 'shake': isCartAdded.value }
})
</script>
<style scoped lang="scss">
.shake {
  animation: shakeCart .4s ease-in-out forwards;
}
@keyframes shakeCart {
  25% {
    transform:translateX(6px)
  }
  50% {
    transform:translateX(-4px);
  }
  75% {
    transform:translateX(2px);
  }
  100% {
    transform:translateX(0);
  }
}
:deep(.v-badge__badge) {
  position: relative;
  left: -13px !important;
  top: -5px;
}
</style>