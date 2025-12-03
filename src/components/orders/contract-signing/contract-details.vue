<template>
<v-container>
  <div class="size-16 w-700 mb-1">{{ $lang('Contract Details') }}</div>
  <div class="size-14 my-2">{{ $lang('Contract Template') }}</div>
  <v-row>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      v-for="(item, i) in contractDetails"
      :key="i">
      <div class="size-16 w-700 mb-1">{{ item.name }}</div>
      <v-table class="table">
        <thead>
          <tr>
            <th
              align="left"
              :width="`${100 / item.headers.length}%`"
              v-for="(header, index) in item.headers"
              :key="index">
              {{ header.value }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(value, i) in item.items"
            :key="i"
            class="item-row">
            <template
              v-for="(elem, key) in value"
              :key="key">
              <td v-if="key !== 'id'">
                <KeyValue>
                  <template #value>
                    <div
                      class="size-15"
                      v-html="elem" />
                  </template>
                </KeyValue>
              </td>
            </template>
          </tr>
        </tbody>
      </v-table>
      <v-row class="mt-1">
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6">
          <KeyValue
            label="Remarks"
            :loading="loading"
            :value="item.remarks" />
        </v-col>
      </v-row>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div
        v-if="loading"
        class="mb-5">
        <v-skeleton-loader type="list-item-three-line" />
      </div>
      <div v-else>
        <div class="size-14 w-700 mb-n2 mt-1">{{ $lang('Fulfillment') }}</div>
        <BaseCheckbox
          readonly
          v-model="data.requireFulfillment"
          color="dark-blue">
          <template #default>
            <div class="size-14">{{ $lang('Require Fulfillment') }}</div>
          </template>
        </BaseCheckbox>
      </div>
      <v-table class="table mt-n4">
        <thead>
          <tr>
            <th width="20%">{{ $lang('Fulfilled') }}</th>
            <th width="40%">{{ $lang('Requirements') }}</th>
            <th width="40%">{{ $lang('Remarks') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td
              align="center"
              colspan="4">
              <v-skeleton-loader type="list-item-three-line" />
            </td>
          </tr>
          <tr v-else-if="!data.requirements?.length && !loading">
            <td
              align="center"
              colspan="4">
              <div class="size-15 mt-2 text-grey">{{ $lang('No requirements data.') }}</div>
            </td>
          </tr>
          <tr
            v-else
            v-for="(item, i) in data.requirements"
            :key="i"
            class="item-row">
            <td>
              <BaseCheckbox
                readonly
                hide-details
                class="checkbox"
                v-model="item.isFulfilled"
                color="dark-blue" />
            </td>
            <td>
              <KeyValue>
                <template #value>
                  <div
                    class="size-15"
                    v-html="item.name" />
                </template>
              </KeyValue>
            </td>
            <td>
              <KeyValue>
                <template #value>
                  <div
                    class="size-15"
                    v-html="item.remarks" />
                </template>
              </KeyValue>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <KeyValue
        :loading="loading"
        :label="$lang('Terms and Conditions')">
        <template #value>
          <div
            class="size-14 mt-2"
            v-html="data?.terms" />
        </template>
      </KeyValue>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <KeyValue
        :loading="loading"
        :label="$lang('Contract Notes')">
        <template #value>
          <div
            class="size-14"
            v-html="data?.notes" />
        </template>
      </KeyValue>
    </v-col>
  </v-row>
  <v-divider
    class="mt-8"
    color="#7777"/>
</v-container>
</template>
<script setup>
import { computed } from "vue"
import KeyValue from "./key-value.vue"
import BaseCheckbox from "@/components/reusables/BaseCheckbox.vue"
const emit = defineEmits(['update:model-value'])
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  loading: Boolean
})
const contractDetails = computed(() => {
  return  props.data?.contractDetails?.map(item => {
    return {
      name: item.name,
      remarks: item.remarks,
      headers: item.headers.sort((a, b) => a.key.localeCompare(b.key)),
      items: item.items.map(elem => {
        let form = {}
        Object.keys(elem).map(keys => {
          Object.assign(form, {
            [keys]: elem[keys]
          })
        })
        return form
      })
    }
  })
})
</script>
<style scoped lang="scss">
.table th {
  font-weight: bold !important;
  font-size: 0.875em;
  text-align: left;
}
.table td {
  height: 10px;
}
</style>