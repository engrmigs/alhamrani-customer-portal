<template>
<v-container>
  <div class="size-16 w-700">{{ $lang('Contract Period') }}</div>
  <v-row class="mt-0">
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6">
      <KeyValue
        :loading="loading"
        :label="$lang('Contract Start')"
        :value="formatDate(contractPeriod?.startDate)"/>
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6">
      <KeyValue
        :loading="loading"
        :label="$lang('Contract End')"
        :value="formatDate(contractPeriod?.endDate)"/>
    </v-col>
  </v-row>
  <v-divider
    class="mt-8"
    color="#7777"/>
</v-container>
</template>
<script setup>
import { computed } from 'vue'
import KeyValue from "./key-value.vue"
import { formatDate } from "@/utility/helpers"
const emit = defineEmits(['update:model-value'])
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  loading: Boolean
})
const contractPeriod = computed(() => {
  return {
    startDate: props.data.startDate,
    endDate: props.data.endDate
  }
})
</script>