<template>
<v-row>
  <v-col
    cols="12"
    md="12">
    <v-tabs
      class="mb-5 tab"
      v-model="tab">
      <v-tab
        v-for="(item, i) in details"
        :key="i"
        :value="item.tab"
        hide-slider
        class="text-capitalize tab-item"
        :class="{'active': item.tab === tab}"
        :variant="item.tab === tab ? 'flat' : 'outlined'"
        :color="item.tab === tab ? 'light-blue' : 'red'">
        <div class="size-16">{{ $lang(item.title) }}</div>
      </v-tab>
    </v-tabs>
    <slot name="product-name" />
  </v-col>
  <v-col
    cols="12"
    md="12"
    class="mt-n2">
    <v-tabs-window v-model="tab">
      <v-tabs-window-item
        v-for="(item, index) in details"
        :key="index"
        :value="item.tab">
        <div class="size-14" v-html="item.value" />
      </v-tabs-window-item>
    </v-tabs-window>
  </v-col>
</v-row>
</template>
<script setup>
import { computed, ref } from 'vue'
const props = defineProps({
  others: String,
  description: String
})
const tab = ref(0)
const details = computed(() => {
  return [
    { tab: 0, title: 'Description', value: props.description },
    { tab: 1, title: 'Other Details', value: props.others },
  ]
})
</script>
<style scoped>
.tab {
  border: thin solid #e0e0e0;
  width: 70%;
  background-color: #fcfafa;
  border-radius: 10px !important;
}
.tab-item {
  width: 50%;
  border: none;
  margin: 0;
}
.active {
  border-radius: 10px !important;
  font-weight: 700;
}
</style>