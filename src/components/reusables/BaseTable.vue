<template>
<v-table class="table mt-4">
  <thead>
    <tr>
      <th
        v-for="(item, index) in headers"
        :key="index"
        :class="{'text-center': item === 'Actions'}">
        <slot
          :props="item"
          :name="`header-${_.camelCase(item)}`">
          <div class="size-17 text-black w-700">{{ item }}</div>
        </slot>
      </th>
    </tr>
  </thead>
  <tbody>
    <tr v-if="!data.length && !loading">
      <td
        :colspan="headers.length"
        class="size-17 w-300 text-grey text-center">
        {{ noDataMsg }}
      </td>
    </tr>
    <tr v-if="loading">
      <td
        :colspan="headers.length">
        <slot name="loading">
          <v-skeleton-loader type="paragraph" />
        </slot>
      </td>
    </tr>
    <template
      v-else
      v-for="(item, index) in data"
      :key="index">
      <tr
        :class="{'row-color': index % 2}"
        class="pointer">
        <td
          v-for="(value, key) in item"
          :key="key"
          class="w-400"
          v-show="isVisible(key)">
          <slot
            :props="item"
            :name="key">
            <BaseStatus
              variant="tonal"
              size="small"
              v-if="key === 'status'"
              :color="storefrontStatusColor(value)">
              <template #default>
                <div class="size-17 w-700">{{ $lang(storefrontStatusLabel(value)) }}</div>
              </template>
            </BaseStatus>
            <div v-else class="size-16 w-400">{{ value }}</div>
          </slot>
        </td>
        <td class="text-center">
          <slot
            :props="item"
            name="actions">
            <BaseButton
              v-for="(value, i) in actions"
              :key="i"
              size="40px"
              variant="text"
              class="pa-0"
              @click.stop="emit('table-actions', value, item, index)">
              <img :src="`/icons/${value.icon}.svg`" />
            </BaseButton>
          </slot>
        </td>
      </tr>
    </template>
  </tbody>
</v-table>
</template>
<script setup>
import BaseStatus from './BaseStatus.vue'
import BaseButton from './BaseButton.vue'
import { storefrontStatusColor, storefrontStatusLabel } from '@/utility/helpers'
import _ from "lodash"
const emit = defineEmits(['table-actions', 'row-click'])
const props = defineProps({
  headers: {
    type: Array,
    default: []
  },
  data: {
    type: Array,
    default: []
  },
  actions: {
    type: Array,
    default: []
  },
  loading: {
    type: Boolean,
    default: false
  },
  noDataMsg: {
    type: String,
    default: 'No orders found.',
  }
})
const isVisible = (args) => props.headers.some(item => args === _.camelCase(item))
</script>
<style scoped>
.table {
  border: 1px solid #d0d0d077;
  border-radius: 12px;
}
.table thead {
  background-color: #E1EBF8;
}
.table th {
  border-bottom: thin solid #ddd8d877;
}
.header-label {
  font-size: 1.100em;
}
.pointer:hover {
  background-color: #c6c6c677;
}
.row-color {
  background-color: #e4e4e477;
}
.status-label {
  font-size: 0.875em;
}
</style>