<template>
<BaseModal
  v-model="show"
  :width="$vuetify.display.mdAndUp ? '28%' : '100%'"
  :title="$lang('Filter')"
  persistent
  :actions="false">
  <template #content>
    <v-row class="mt-0">
      <v-col
        cols="12"
        sm="12"
        md="12"
        lg="12">
        <div class="size-14">{{ $lang('Sort By') }}</div>
        <BaseSelect
          class="mt-1"
          :placeholder="$lang('Select Sort')"
          density="compact"
          v-model="sort.sort"
          :items="sortOptions" />
         <div class="size-14">{{ $lang('Product Categories') }}</div>
        <BaseSelect
          class="mt-1"
          :placeholder="$lang('Product Categories')"
          v-model="sort.categoryIds"
          :loading="categories.loading"
          :disabled="categories.loading"
          :items="categories.list" />
      </v-col>
    </v-row>
    <v-row class="mt-n2">
      <v-col cols="6">
        <BaseButton
          block
          variant="text"
          color="black"
          @click="$emit('close')">
          <div class="size-16 w-500">{{ $lang('Cancel') }}</div>
        </BaseButton>
      </v-col>
      <v-col cols="6">
        <BaseButton
          block
          @click="$emit('apply')">
          <div class="size-16 w-500">{{ $lang('Apply') }}</div>
        </BaseButton>
      </v-col>
    </v-row>
  </template>
</BaseModal>
</template>
<script setup>
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import { computed, onMounted, reactive } from 'vue'
import { AccountStore } from "@/stores/account"
import Api from '@/api'
const API = new Api()
const { account } = AccountStore()
const show = true
const categories = reactive({
  loading: true,
  list: []
})
/**
 * Sort Options in Discount Table
 */
const sortOptions = [
  { sortOrder: "asc", sortBy: "name", name: "Name: A - Z" },
  { sortOrder: "desc", sortBy: "name", name: "Name: Z - A" }
]
const props = defineProps({
  modelValue: Object,
})
const emit = defineEmits(['update:model-value', 'apply'])
const sort = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
onMounted(() => {
  fetchProductCategories()
})
const fetchProductCategories = async () => {
  categories.loading = true
  const { ok, data } = await API.call({
    endPoint: 'api/v1/categories/map',
    params: {
      useDefault: false,
      projectId: account.projectId
    }
  })
  categories.loading = false
  if(!ok) return
  categories.list = data.data?.map(item => {
    return {
      id: item._id,
      name: item.name
    }
  })
}
</script>
