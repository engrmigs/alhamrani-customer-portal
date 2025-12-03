<template>
<v-container>
  <div class="size-16 w-700 mb-2">{{ $lang('Order Reference') }}</div>
  <div
    v-if="loading"
    class="d-flex w-100 px-4">
    <div class="w-50">
      <v-skeleton-loader type="list-item-two-line" />
    </div>
    <div class="w-50">
      <v-skeleton-loader type="list-item-two-line" />
    </div>
  </div>
  <v-row
    v-else
    v-for="(item, i) in data.orderInfo?.items"
    :key="i">
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6">
      <div
        v-if="!i"
        class="size-15 w-700">
        {{ $lang('Item') }}
      </div>
      <div class="size-14">{{ item.name }}</div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6">
      <div
        v-if="!i"
        class="size-15 w-700">
        {{ $lang('Fees (Price)') }}
      </div>
      <div class="size-14">{{ item.totalPrice }}</div>
    </v-col>
  </v-row>
  <v-divider
    class="mt-8"
    color="#7777"/>
</v-container>
</template>
<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  loading: Boolean
})
</script>
