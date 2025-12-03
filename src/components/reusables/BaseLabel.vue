<template>
  <div
    v-if="label"
    class="size-15">
    {{ label }}
    <span
      v-if="required"
      class="text-red">
      *
    </span>
  </div>
</template>
<script setup>
defineProps({
  label: String,
  required: {
    type: Boolean,
    default: false
  }
})
</script>
