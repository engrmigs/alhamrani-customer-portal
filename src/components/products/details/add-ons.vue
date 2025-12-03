<template>
<v-row class="my-16 add-ons-wrapper">
  <v-col
    cols="12"
    sm="12"
    md="12"
    lg="12">
    <div class="d-flex justify-space-between align-center">
      <div>
        <div class="size-25 w-700">{{ $lang('Add Ons') }} <span class="size-10 text-grey">{{ $lang('(Optional)') }}</span></div>
        <div class="size-16">{{ $lang('You may select multiple Add Ons') }}</div>
      </div>
      <div class="d-flex align-center">
        <BaseButton
          variant="tonal"
          color="grey"
          class="mx-1"
          icon="mdi-chevron-left"
          :disabled="paging.page <= 1 || !data?.length"
          @click="prev"/>
        <BaseButton
          variant="tonal"
          color="grey"
          class="mx-1"
          icon="mdi-chevron-right"
          :disabled="paging.page >= Math.ceil(data?.length/paging.limit) || !data?.length"
          @click="next"/>
      </div>
    </div>
    <div
      v-if="!data?.length && !loading"
      class="mt-3 text-grey size-15">
      {{ $lang('No Add Ons available.') }}
    </div>
  </v-col>
  <template v-if="loading">
    <v-col
      v-for="item in 3"
      :key="item">
      <v-skeleton-loader type="card, article" />
    </v-col>
  </template>
  <v-col
    v-else
    cols="12"
    sm="12"
    md="4"
    lg="4"
    class="mt-5"
    v-for="(item, i) in paging.list"
    :key="i">
    <v-card
      elevation="2"
      :class="{'selected': item?.isSelected}"
      class="card"
      @click="selectedItem(item)">
      <v-card-item class="mt-6">
        <v-img
          v-if="item.image?.url"
          contain
          :aspect-ratio="16/10"
          :src="item.image?.url"  />
        <div class="size-20 w-700 mt-6">{{ item.name }}</div>
        <div 
          class="size-16 mt-2 elepsis"
          v-html="item.description" />
      </v-card-item>
      <v-card-item class="actions pb-6">
        <div class="d-flex align-center justify-space-between">
          <div
            class="size-19 w-700"
            v-html="currency(item.basePrice, 'SAR')" />
        </div>
      </v-card-item>
    </v-card>
  </v-col>
</v-row>
</template>
<script setup>
import { reactive, watch } from 'vue'
import { currency } from '@/utility/helpers'
import BaseButton from "@/components/reusables/BaseButton.vue"
const props = defineProps({
  data: Array,
  loading: Boolean
})
const paging = reactive({
  list: [],
  page: 1,
  limit: 3
})
watch(() => props.data, (val) => {
  pager()
}, { deep: true })
const emit = defineEmits(['update:model-value'])
const selectedItem = (args) => {
  args.isSelected = !args.isSelected
  const selected = props.data?.filter(item => item.isSelected)
  emit('update:model-value', selected)
}
const prev = () => {
  paging.page--
  pager()
}
const next = () => {
  paging.page++
  pager()
}
const pager = () => {
  let startIndex = (paging.page - 1) * paging.limit
  let endIndex = startIndex + paging.limit
  paging.list = props.data?.slice(startIndex, endIndex)
}
</script>
<style scoped>
.add-ons-wrapper {
  min-height: 70vh;
  padding-bottom: 50px;
}
.card {
  height: 65vh;
  width: 100%;
  border-radius: 9px;
}
.selected {
  background-color: #DBDFFF;
  outline: 2px solid #3C4FF8;
}
.card:hover {
  border-radius: 7px;
  cursor: pointer;
  transition: .2s ease-in-out;
  outline: 2px solid #3C4FF8;
}
.actions {
  width: 100%;
  position: absolute;
  bottom: 0;
}
</style>