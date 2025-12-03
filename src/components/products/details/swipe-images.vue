<template>
<div>
  <v-skeleton-loader
    v-if="loading"
    type="card, article, actions" />
  <Swiper
    :modules="modules"
    @swiper="getSwiper"
    @slideChange="swipeImage">
    <swiper-slide
      v-for="(item, index) in images"
      :key="index">
      <v-img
        contain
        :aspect-ratio="14/9"
        :src="item?.url"/>
    </swiper-slide>
  </Swiper>
  <Swiper
    class="mt-8"
    :modules="modules"
    :spaceBetween="0"
    :slidesPerView="6"
    :preventClicks="false"
    :watchSlidesProgress="true">
    <swiper-slide
      v-for="(item, index) in images"
      :key="index"
      @click="changeTile(index)"
      class="pa-1">
      <v-img
        contain
        :aspect-ratio="14/9"
        :class="{'active': index == current}"
        class="thumbnails"
        :src="item?.thumbUrl" />
    </swiper-slide>
  </Swiper>
  <v-dialog
    v-model="modal.show"
    fullscreen>
    <v-card class="text-center">
      <div class="mt-3">
        <BaseButton
          size="sm"
          variant="outlined"
          icon="mdi-close"
          @click="showImageModal()" />
      </div>
    </v-card>
  </v-dialog>
</div>
</template>
<script setup>
import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/navigation"
import "swiper/css/thumbs"
import { Swiper, SwiperSlide } from "swiper/vue"
import { Autoplay, FreeMode, Navigation, Thumbs } from "swiper/modules"
import { computed, reactive, ref, watch } from "vue"
import BaseButton from '@/components/reusables/BaseButton.vue'
const props = defineProps({
  modelValue: [Number, String],
  data: Array,
  loading: Boolean,
})
const modal = reactive({
  show: false,
  src: ''
})
const swiper = ref(null)
const modules = [Autoplay, FreeMode, Navigation, Thumbs]
const emit = defineEmits(['update:model-value'])
const current = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
const images = computed(() => props.data)
watch(() => current.value, (val) => changeTile(val))
const changeTile = (args) => {
  emit('update:model-value', args, images.value[args])
  swiper.value.slideTo(args)
}
const getSwiper = (args) => {
  swiper.value = args
  changeTile(current.value)
}
const swipeImage = (args) => changeTile(args.activeIndex)
const showImageModal = (args = false, item = '') => {
  modal.show = args
  modal.src = item
}
</script>
<style scoped>
.thumbnails {
  border: 1px solid rgb(var(--v-theme-grey-brown));
  border-radius: 6px;
}
.active {
  outline: 2px solid rgb(var(--v-theme-primary));
}
</style>