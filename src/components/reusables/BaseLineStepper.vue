<template>
<div>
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
          'width': $vuetify.display.smAndDown ? '27px' : width,
          'height': $vuetify.display.smAndDown ? '27px' : height
        }"
        :class="{'dark-blue': ['current', 'done'].includes(item.status)}"
        class="dot">
        <v-icon
          v-if="['done'].includes(item.status)"
          :size="$vuetify.display.smAndDown ? '16px' : '18px'"
          color="white"
          class="mt-n1">
          mdi-check-bold
        </v-icon>
      </div>
      <v-divider
        v-if="i < data.length-1"
        :thickness="2"
        opacity="1"
        :class="{'dark-blue': ['current', 'done'].includes(item.status)}"
        class="divider mt-n4" />
      <div
        :class="{
          'active-label': item.status,
          'last-label': i === data.length-1,
          'mobile-view': $vuetify.display.smAndDown
        }"
        class="size-13 text-grey mt-4 px-0 text-center">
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
    default: '30px'
  },
  height: {
    type: String,
    default: '30px'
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
  left: 44%;
  width: 100%;
  border: 1px solid rgb(var(--v-theme-light-gray));
}
.dot {
  background-color: white;;
  border-radius: 50%;
  margin: auto;
  border: 3px solid rgb(var(--v-theme-light-gray));
  position: relative;
  z-index: 2;
  text-align: center;
}
.dark-blue {
  background-color: rgb(var(--v-theme-dark-blue)) !important;
  border: 2px solid rgb(var(--v-theme-dark-blue)) !important;
}
.active-label {
  color: rgb(var(--v-theme-dark-blue)) !important;
  font-weight: 600 !important;
}
.last-label {
  position: relative;
  top: -12px;
}
.mobile-view {
  font-size: 0.700em !important;
}
</style>