<template>
<div class="w-100">
  <v-skeleton-loader
    v-if="loading"
    type="list-item-two-line" />
  <div
    v-else
    class="d-flex justify-center">
    <div
      v-for="(item, i) in data"
      :key="i"
      class="w-100"
      @click="stepTo(item)">
      <div
        :style="{
          'width': width,
          'height': height
        }"
        :class="{'dark-blue': ['current', 'done'].includes(item.status)}"
        class="dot">
        <v-icon
          v-if="['done'].includes(item.status)"
          size="16px"
          color="white"
          class="icon">
          mdi-check-bold
        </v-icon>
      </div>
      <v-divider
        v-if="i < data.length-1"
        thickness="2"
        opacity="1"
        :class="{'dark-blue': ['current', 'done'].includes(item.status)}"
        class="divider" />
      <div
        :class="{
          'active-label': item.status,
          'last-label': i === data.length-1
        }"
        class="text-body-2 text-grey mt-4 px-4 text-center">
        {{ $lang(item.name) }}
      </div>
    </div>
  </div>
</div>
</template>
<script setup>
const props = defineProps({
  data: Array,
  loading: Boolean,
  width: {
    type: String,
    default: '25px'
  },
  height: {
    type: String,
    default: '25px'
  }
})
const emit = defineEmits(['step-to'])
const stepTo = (args) => {
  if(!args.status) return
  emit('step-to', args)
}
</script>
<style scoped lang="scss">
.divider {
  position: relative;
  z-index: 0;
  left: 50%;
  width: 100%;
  margin-top: -14px;
  border: 2px solid rgb(var(--v-theme-light-gray));
}
.dot {
  background-color: white;;
  border-radius: 50%;
  margin: auto;
  border: 2px solid rgb(var(--v-theme-light-gray));
  position: relative;
  z-index: 2;
}
.dark-blue {
  background-color: rgb(var(--v-theme-primary)) !important;
  border: 2px solid rgb(var(--v-theme-primary)) !important;
}
.active-label {
  color: rgb(var(--v-theme-primary)) !important;
  font-weight: 700 !important;
}
.icon {
  position: relative;
  top: -3px;
  left: 2px;
}
.last-label {
  margin-top: 5px !important;
}
</style>