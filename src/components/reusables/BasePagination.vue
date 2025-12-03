<template>
<v-row>
  <v-col
    cols="12"
    md="6"
    lg="6"
    sm="12">
    <div class="mt-4 label w-400 text-grey">
      {{ $lang('Showing data') }} 
      {{ pagination.value }} 
      {{ $lang('to') }} 
      {{ pagination.totalPage }} 
      {{ $lang('of') }} 
      {{ pagination.total }} 
      {{ $lang('Entries') }}
    </div>
  </v-col>
  <v-col
    cols="12"
    md="6"
    lg="6"
    sm="12"
    class="text-right">
    <v-pagination
      v-model="pagination.value"
      :length="pagination?.totalPage"
      :total-visible="totalVisible"
      @update:model-value="customPage"/>
  </v-col>
</v-row>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({
  modelValue: Object,
  totalVisible: {
    type: [String, Number],
    default: 4
  }
})
const emit = defineEmits(['update:model-value'])
const pagination = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
const customPage = (args) => {
  pagination.value.value = args
  if(parseInt(args) > pagination.value.totalPage) {
    pagination.value.value = pagination.value.totalPage
  }
  emit('update:model-value', pagination.value)
}
</script>
<style scoped>
.paging {
  max-width: 50px;
}
:deep(input) {
  text-align: center;
  max-height: 50px;
}
:deep(li) {
  background-color: #f2f1f177;
  border-radius: 5px;
  border: 1px solid #d5d5d5;
}
:deep(button) {
  font-size: 14px !important;
  width: 40px !important;
  height: 40px !important;
}
:deep(.v-pagination__item--is-active) {
  background-color: #052674;
  color: white;
}
:deep(nav) {
  float: right;
}
.label {
  font-size: 0.875em;
}
</style>