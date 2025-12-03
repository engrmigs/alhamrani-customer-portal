<template>
  <div :class="{'my-16': $vuetify.display.mdAndUp}">
    <div class="d-flex justify-space-between">
      <div>
        <div class="size-25 w-700">{{ $lang('Package') }}</div>
        <div class="size-16">{{ $lang('Select your package') }}</div>
      </div>
      <div class="d-flex align-center hidden-md-and-up">
        <BaseButton
          variant="tonal"
          color="grey"
          class="mx-1"
          icon="mdi-chevron-left"
          :disabled="paging.page <= 1"
          @click="prev"/>
        <BaseButton
          variant="tonal"
          color="grey"
          class="mx-1"
          icon="mdi-chevron-right"
          :disabled="paging.page >= Math.ceil(paging.list?.length/paging.limit)"
          @click="next"/>
      </div>
    </div>
    <div
      v-if="!packages.list?.length && !packages.loading"
      class="mt-5 size-15 text-grey">
      {{ $lang('No packages available.') }}
    </div>
    <v-row
      v-else-if="!packages.list?.length && packages.loading"
      class="mt-5 size-15 text-grey">
      <v-col
        v-for="item in 3"
        :key="item">
        <v-skeleton-loader type="card, article" />
      </v-col>
    </v-row>
    <div v-else>
      <div class="hidden-sm-and-down">
        <v-row
          no-gutters
          class="mt-6">
          <v-col
            cols="12"
            sm="12"
            md="3"
            lg="3">
            <div class="left-border d-flex divider-featured align-center justify-center">
              <div class="size-25 w-700">{{ $lang('Included Features') }}</div>
            </div>
            <div class="left-border text-black">
              <div class="size-16 w-700 text-primary divider py-3 px-6">{{ $lang('Basic Information') }}</div>
              <div class="size-14 py-3 px-6">{{ $lang('Package Code') }}</div>
              <v-divider color="#7777" />
              <div class="size-14 py-3 px-6">{{ $lang('Description') }}</div>
            </div>
            <div class="left-border text-black specification indent">
              <div class="size-16 w-700 text-primary divider pa-3">{{ $lang('Specification') }}</div>
              <div class="size-14 pa-3">{{ $lang('Inventory Type') }}</div>
              <v-divider color="#7777" />
              <div class="size-14 pa-3">{{ $lang('No. of Users') }}</div>
              <v-divider color="#7777" />
              <div class="size-14 pa-3">{{ $lang('No. of Branches') }}</div>
              <v-divider color="#7777" />
              <div class="size-14 pa-3">{{ $lang('No. of Warehouses') }}</div>
            </div>
            <div class="left-border text-black indent">
              <div class="size-16 w-700 text-primary divider py-3 pl-3">{{ $lang('Package Inclusions') }}</div>
            </div>
          </v-col>
          <v-col
            cols="12"
            sm="12"
            md="3"
            lg="3"
            v-for="(item, i) in packages?.list"
            :key="i"
            @click="selectedItem(item)"
            @mouseover="mouseHover(item, true)"
            @mouseleave="mouseHover(item)"
            class="pointer mt-1"
            :class="{
              'hover-item': item?.isHover,
              'px-2': i
            }">
            <div
              v-if="item.name === 'Ultra Package'"
              class="discount-label">
              <v-chip
                color="warning"
                variant="flat">
                <div class="size-15 w-700">20% OFF</div>
              </v-chip>
            </div>
            <v-menu 
              open-on-hover
              location="bottom">
              <template v-slot:activator="{ props }">
                <div
                  v-bind="props"
                  :class="{
                    'active-package-name': item?.isSelected,
                    'mr-2': !i
                  }"
                  class="text-center package-name size-22 w-700">
                  {{ stringLimit(item.name, 17) }}
                  <v-icon
                    v-if="item.name?.length >= 17"
                    v-bind="props"
                    :color="item?.isHover || item?.isSelected ? 'white' : 'primary'"
                    size="16px">
                    mdi-information-outline
                  </v-icon>
                </div>
              </template>
              <v-card
                v-if="item.name?.length >= 17"
                class="ml-n4"
                width="400">
                <v-card-item class="bg-primary">
                  <div class="size-15 w-600">Package Name</div>
                </v-card-item>
                <v-card-text class="pt-3 pb-5 size-22 w-700">{{ item.name }}</v-card-text>
              </v-card>
            </v-menu>
            <div
              :class="{
                'column-border': i,
                'column-border-0 mr-2': !i
              }"
              class="text-center">
              <div
                :class="{
                  'pricing-selected': item?.isSelected,
                  'bg-blue-purple': item?.isHover
                }"
                class="py-3 d-flex align-center justify-center">
                <div
                  v-if="parseFloat(item.discount) > parseFloat(item.price)"
                  class="d-flex">
                  <div
                    class="size-32 w-700 pricing"
                    v-html="currency(item.discount, 'SAR')" />
                  <div
                    class="size-15 w-700 text-grey pricing original-price"
                    v-html="currency(item.price, 'SAR')" />
                </div>
                <div
                  v-else
                  class="size-32 w-700 pricing"
                  v-html="currency(item.price, 'SAR')" />
              </div>
              <div
                :class="{'divider-active': item?.isSelected  || item.isHover}"
                class="divider py-3">
                --
              </div>
              <div
                :class="{ 'active-values': item?.isSelected || item.isHover}"
                class="size-14">
                <div class="py-3">{{ item.basicInformation.packageCode }}</div>
                <v-divider :color="i <= 0 ? '#7777' : 'white'" />
                <div class="py-3 px-4">
                  <div v-if="item.basicInformation.description?.length >= 34">
                    <v-menu 
                      open-on-hover
                      location="bottom">
                      <template v-slot:activator="{ props }">
                        <div
                          v-bind="props"
                          class="size-16">
                          {{ stringLimit(item.basicInformation.description, 34) }}
                          <BaseButton
                            v-if="item.basicInformation.description?.length >= 34"
                            class="help"
                            icon
                            variant="text"
                            size="15px">
                            <v-icon size="16px">mdi-information-outline</v-icon>
                          </BaseButton>
                        </div>
                      </template>
                      <v-card
                        class="ml-n4"
                        width="400">
                        <v-card-item class="bg-primary">
                          <div class="size-15 w-600">{{ $lang('Description') }}</div>
                        </v-card-item>
                        <v-card-text class="pt-3 pb-5">{{ item.basicInformation.description }}</v-card-text>
                      </v-card>
                    </v-menu>
                  </div>
                  <div v-else>{{ item.basicInformation.description }}</div>
                </div>
              </div>
              <div
                :class="{'divider-active': item?.isSelected || item.isHover}"
                class="divider py-3">
                --
              </div>
              <div
                :class="{ 'active-values': item?.isSelected || item.isHover}"
                class="size-14">
                <div class="py-3">{{ item.specification.inventoryType }}</div>
                <v-divider :color="i <= 0 ? '#7777' : 'white'" />
                <div class="py-3">{{ item.specification.numberOfUsers }}</div>
                <v-divider :color="i <= 0 ? '#7777' : 'white'" />
                <div class="py-3">{{ item.specification.numberOfBranches }}</div>
                <v-divider :color="i <= 0 ? '#7777' : 'white'" />
                <div class="py-3">{{ item.specification.numberOfWarehouses }}</div>
              </div>
              <div
                :class="{'divider-active': item?.isSelected || item.isHover}"
                class="divider" style="height: 48px;">
                --
              </div>
            </div>
          </v-col>
        </v-row>
        <template
          v-for="(item, i) in packages.moduleHeader"
          :key="i">
          <v-row
            v-if="item !== 'addOns' && hasModules(item)"
            no-gutters>
            <v-col
              cols="12"
              sm="12"
              md="3"
              lg="3">
              <div
                class="column-border-inclusion-name w-100 d-flex align-center w-100">
                <div class="size-14 ml-6">{{ item }}</div>
              </div>
              <v-divider color="#7777"/>
            </v-col>
            <v-col
              sm="12"
              cols="12"
              md="3"
              lg="3"
              v-for="(pack, t) in packages.list"
              :key="t"
              @click="selectedItem(pack)"
              @mouseover="mouseHover(pack, true)"
              @mouseleave="mouseHover(pack)"
              class="pointer"
              :class="{
                'hover-item': pack?.isHover,
                'px-2': t
              }">
              <div
                class="others light-blue"
                :class="{
                  'column-border-inclusion': t,
                  'column-border-inclusion-0 mr-2': !t,
                  'package-selected': pack?.isSelected
                }">
                <div
                  v-if="packages.original[item]?.[paging.startIndex + t].filter(value => value).length <= 0"
                  class="text-grey w-100 d-flex align-center justify-center">
                  <v-icon
                    size="20px"
                    color="success">
                    mdi-check
                  </v-icon>
                </div>
                <v-row>
                  <v-col
                    v-for="(value, i) in  packages.original[item]?.[paging.startIndex + t]"
                    :key="i"
                    cols="12"
                    class="text-center">
                    <div class="size-14 ml-n10">{{ value }}</div>
                  </v-col>
                </v-row>
              </div>
              <v-divider
                class="mr-2"
                v-if="packages.moduleHeader?.length - 3 === i || !t"
                color="#7777"/>
            </v-col>
          </v-row>
        </template>
        <template
          v-for="(item, i) in packages.moduleHeader"
          :key="i">
          <v-row
            v-if="!i"
            no-gutters>
            <v-col
              cols="12"
              sm="12"
              md="3"
              lg="3">
              <div class="left-border text-black indent">
                <div class="size-16 w-700 text-primary divider py-3 pl-3">{{ $lang('Add Ons') }}</div>
              </div>
            </v-col>
            <v-col
              cols="12"
              sm="12"
              md="3"
              lg="3"
              v-for="(item, i) in packages.list"
              :key="i"
              @click="selectedItem(item)"
              @mouseover="mouseHover(item, true)"
              @mouseleave="mouseHover(item)"
              class="pointer"
              :class="{
                'hover-item': item?.isHover,
                'px-2': i
              }">
              <div
                :class="{
                  'column-border-add-ons': i,
                  'column-border-0-add-ons mr-2': !i
                }"
                class="text-center">
                <div
                  :class="{'divider-active': item?.isSelected  || item.isHover}"
                  class="divider py-3">
                  --
                </div>
              </div>
            </v-col>
          </v-row>
          <v-row
            v-if="item === 'addOns' && hasModules(item)"
            no-gutters>
            <v-col
              cols="12"
              sm="12"
              md="3"
              lg="3">
              <div
                class="column-border-inclusion-name-addons w-100 d-flex align-center w-100">
                <div class="size-14 ml-6">{{ $lang('Add Ons Inclusion') }}</div>
              </div>
              <v-divider color="#7777"/>
            </v-col>
            <v-col
              sm="12"
              cols="12"
              md="3"
              lg="3"
              v-for="(pack, t) in packages.list"
              :key="t"
              @click="selectedItem(pack)"
              @mouseover="mouseHover(pack, true)"
              @mouseleave="mouseHover(pack)"
              class="pointer"
              :class="{
                'hover-item': pack?.isHover,
                'px-2': t
              }">
              <div
                class="others light-blue"
                :class="{
                  'column-border-inclusion-addons': t,
                  'column-border-inclusion-addons-0 mr-2': !t,
                  'package-selected': pack?.isSelected
                }">
                <div
                  v-if="packages.original[item]?.[paging.startIndex + t]?.length <= 0"
                  class="text-grey">
                  -
                </div>
                <div 
                  v-else
                  class="ml-7">
                  <div
                    v-for="(value, i) in  packages.original[item]?.[paging.startIndex + t]"
                    :key="i"
                    class="my-1">
                    <v-icon
                      size="15px"
                      color="success">
                      mdi-check
                    </v-icon>
                    <span class="size-14 ml-2">{{ value.name }}</span>
                  </div>
                </div>
              </div>
              <v-divider
                class="mr-2"
                v-if="packages.moduleHeader?.length - 3 === i || !t"
                color="#7777"/>
            </v-col>
          </v-row>
        </template>
      </div>
      <div class="hidden-md-and-up">
      <v-row
        no-gutters
        class="mt-4">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          v-for="(item, i) in packages?.list"
          :key="i"
          @click="selectedItem(item)"
          @mouseover="mouseHover(item, true)"
          @mouseleave="mouseHover(item)"
          class="pointer my-2 column-border mobile-package"
          :class="{'hover-item': item?.isHover || item?.isSelected}">
          {{ item.name }}
          <div
            v-if="item.name === 'Super Premium Package'"
            class="discount-label">
            <v-chip
              color="warning"
              variant="flat">
              <div class="size-15 w-700">20% OFF</div>
            </v-chip>
          </div>
          <v-menu
            open-on-hover
            location="bottom">
            <template v-slot:activator="{ props }">
              <div
                v-bind="props"
                :class="{'active-package-name': item?.isSelected}"
                class="text-center package-name size-22 w-700">
                {{ stringLimit(item.name, 25) }}
                <v-icon
                  v-if="item.name?.length >= 25"
                  v-bind="props"
                  :color="item?.isHover || item?.isSelected ? 'white' : 'primary'"
                  size="16px">
                  mdi-information-outline
                </v-icon>
              </div>
            </template>
            <v-card
              v-if="item.name?.length >= 25"
              class="ml-n4"
              width="400">
              <v-card-item class="bg-primary">
                <div class="size-15 w-600">Package Name</div>
              </v-card-item>
              <v-card-text class="pt-3 pb-5 size-22 w-700">{{ item.name }}</v-card-text>
            </v-card>
          </v-menu>
          <div class="text-center">
            <div
              :class="{
                'pricing-selected': item?.isSelected,
                'bg-blue-purple': item?.isHover
              }"
              class="py-3 d-flex align-center justify-center">
              <div
                class="size-32 w-700 pricing"
                v-html="currency(item.price, 'SAR')" />
            </div>
            <div
              :class="{ 'active-values': item?.isSelected || item.isHover}"
              class="size-14">
              <div class="py-3">
                <div class="size-15 w-600">Package Code</div>
                <div>{{ item.basicInformation.packageCode }}</div>
              </div>
              <v-divider :color="i <= 0 ? '#7777' : 'white'" />
              <div class="py-3 px-4">
                <div v-if="item.basicInformation.description?.length >= 34">
                  <v-menu 
                    open-on-hover
                    location="bottom">
                    <template v-slot:activator="{ props }">
                      <div
                        v-bind="props"
                        class="size-16">
                        {{ stringLimit(item.basicInformation.description, 34) }}
                        <BaseButton
                          v-if="item.basicInformation.description?.length >= 34"
                          class="help"
                          icon
                          variant="text"
                          size="15px">
                          <v-icon size="16px">mdi-information-outline</v-icon>
                        </BaseButton>
                      </div>
                    </template>
                    <v-card
                      class="ml-n4"
                      width="400">
                      <v-card-item class="bg-primary">
                        <div class="size-15 w-600">{{ $lang('Description') }}</div>
                      </v-card-item>
                      <v-card-text class="pt-3 pb-5">{{ item.basicInformation.description }}</v-card-text>
                    </v-card>
                  </v-menu>
                </div>
                <div v-else>
                  <div class="size-15 w-600">Description</div>
                  <div>{{ item.basicInformation.description }}</div>
                </div>
              </div>
            </div>
            <div
              :class="{ 'active-values': item?.isSelected || item.isHover}"
              class="size-14">
              <div class="py-3">
                <div class="size-15 w-600">Inventory Type</div>
                <div>{{ item.specification.inventoryType }}</div>
              </div>
              <v-divider :color="i <= 0 ? '#7777' : 'white'" />
              <div class="py-3">
                <div class="size-15 w-600">No. of Users</div>
                <div>{{ item.specification.numberOfUsers }}</div>
              </div>
              <v-divider :color="i <= 0 ? '#7777' : 'white'" />
              <div class="py-3">
                <div class="size-15 w-600">No. of Branches</div>
                <div>{{ item.specification.numberOfBranches }}</div>
              </div>
              <v-divider :color="i <= 0 ? '#7777' : 'white'" />
              <div class="py-3 mobile-last-border">
                <div class="size-15 w-600">No. of Warehouses</div>
                <div>{{ item.specification.numberOfWarehouses }}</div>
              </div>
            </div>
          </div>
          <div v-if="item.modules?.[i]?.modules[i]?.length">
            <div class="left-border text-black text-center">
              <div class="size-16 w-700 text-primary divider py-3 pl-3">{{ $lang('Package Inclusions') }}</div>
            </div>
            <div
              v-for="(elem, index) in item.modules"
              :key="index"
              class="py-3 text-center left-border"
              v-show="elem?.modules?.[i]?.length">
              <div class="size-15 w-600">{{ elem.name }}</div>
              <div
                class="py-1"
                v-for="value in elem?.modules?.[i]" :key="value.id">
                {{ value }}
              </div>
            </div>
          </div>
          <div v-if="item.addOns?.length">
            <div class="left-border text-black text-center">
              <div class="size-16 w-700 text-primary divider py-3 pl-3">{{ $lang('Add Ons Inclusions') }}</div>
            </div>
            <div
              v-for="(addons, index) in item.addOns"
              :key="index"
              class="py-3 text-center left-border">
              <div class="size-15">{{ addons.name }}</div>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>
  </div>
  <AddOns
    v-model="order.addOns"
    :loading="order.loading"
    :data="addOns.list"/>
</div>
</template>
<script setup>
import Api from '@/api'
import 'vuetify/styles'
import { onBeforeMount, reactive } from 'vue'
import { ScrollStore } from '@/stores/account'
import BaseButton from "@/components/reusables/BaseButton.vue"
import AddOns from './add-ons.vue'
import { useRoute } from 'vue-router'
import { LangStore } from '@/stores/language.js'
import _ from "lodash"
import { currency } from '@/utility/helpers'
import { stringLimit } from '@/utility/static'
import { useDisplay } from 'vuetify'
const { smAndDown } = useDisplay()
const route = useRoute()
const { order } = ScrollStore()
const { lang } = LangStore()
const API = new Api()
const props = defineProps({
  productName: String
})
const addOns = reactive({
  list: [],
  selected: {}
})
const paging = reactive({
  list: [],
  page: 1,
  limit: 3,
  startIndex: 0,
  endIndex: 0
})
const packages = reactive({
  selected: '', 
  original: {},
  loading: false,
  list: [],
  modules: [],
  moduleHeader: []
})
onBeforeMount(() => {
  fetchPackages()
})
const fetchPackages = async () => {
  packages.loading = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: `api/v1/packages?productId=${route.params.id}&lang=${lang.code === 'ar' ? 'sa' : lang.code}`
  })
  packages.loading = false
  if(!ok) return
  const items = data?.data
  packages.original = items
  if(!items._id) return
  const packageInclusions = getPackageCategories()
  paging.list = items._id?.map((item, index) => {
    return {
      id: items._id?.[index],
      discount: items.discountedPrice?.[index],
      name: items.name?.[index],
      price: items.price?.[index],
      basicInformation: {
        packageCode: items.packageCode?.[index],
        description: items.description?.[index]
      },
      specification: {
        inventoryType: items.inventoryType?.[index],
        numberOfUsers: items.numberOfUsers?.[index],
        numberOfBranches: items.numberOfBranches?.[index],
        numberOfWarehouses: items.numberOfWarehouses?.[index],
      },
      addOns: items.addOns?.[index],
      modules: packageInclusions
    }
  })
  pager()
}
const getPackageCategories = () => {
  let array = []
  Object.keys(packages?.original)?.map(i => {
    const constantKeys = [
      '_id',
      'discountedPrice',
      'addOns',
      'description',
      'inventoryType',
      'name',
      'numberOfBranches',
      'numberOfUsers',
      'numberOfWarehouses',
      'packageCode',
      'price',
    ]
    if(!constantKeys.includes(i)) {
      const category = packages.original?.[i]?.map(item => {
        const data = item.filter(values => values)
        return data.length ? item : []
      })
      array.push({
        name: i,
        modules: category
        })
      }
  })
  packages.moduleHeader = [
    ...array.map(item => item.name),
    // 'Others',
    'addOns'
  ]
  return array
}
const selectedItem = async (args) => {
  args.isSelected = !args.isSelected
  packages.selected =  args.isSelected ? args : ''
  order.item = args.isSelected ? args : {}
  paging.list?.map(item => {
    if(item.id !== args.id) item.isSelected = false
  })
  order.addOns = []
  addOns.list = []
  order.loading = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: `api/v1/add-ons?sortOrder=desc&packageId=${args.id}&sortBy=basePrice&limit=1000`
  })
  order.loading = false
  if(!ok || !data?.data) return
  addOns.list = data.data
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
  if(smAndDown.value) {
    packages.list = paging.list
    return
  }
  paging.startIndex = (paging.page - 1) * paging.limit
  paging.endIndex = paging.startIndex + paging.limit
  packages.list = paging.list?.slice(paging.startIndex, paging.endIndex)
}
const mouseHover = (args, bool = false) => args.isHover = bool
const hasModules = (args) => {
  let hasModule = false
  paging.list?.map(item => {
    if(item.modules?.length) {
      item.modules.map(value => {
        if(value.name === args && value.modules?.length)  hasModule = true
      })
    }
    if(item.addOns?.length) hasModule = true
 })
 return hasModule
}
</script>
<style scoped lang="scss">
.original-price {
  text-decoration: line-through;
}
.original-price :deep(.sar) {
  width: 13px !important;
}
.left-border {
  border-left: 1px solid rgb(var(--v-theme-grey-blue));
}
.others {
  display: flex;
  align-items: center;
  min-height: 7rem;
  padding: 15px 0px;
  text-indent: 35px;
}
.bottom-border {
  border-bottom: 1px solid rgb(var(--v-theme-grey-blue));
  margin-top: 1px;
}
.divider-featured {
  padding: 17px 0px;
  border-top: 1px solid #DDDFE2;
  margin-top: 67px;
  border-right: none !important;
  border-top-left-radius: 8px !important;
}
.add-ons-col-label {
  width: 100% !important;
  height: 100%;
  border-left: 1px solid rgb(var(--v-theme-grey-blue));
  border-bottom: 1px solid rgb(var(--v-theme-grey-blue));
}
.add-ons-label {
  width: 100% !important;
  height: 100%;
  border-left: 1px solid rgb(var(--v-theme-grey-blue));
  min-height: 100px;
}
.add-ons-label-1 {
  border-right: 1px solid rgb(var(--v-theme-grey-blue));
}
.add-ons-divider {
  border-right: 1px solid rgb(var(--v-theme-grey-blue)) !important;
  border-left: 1px solid rgb(var(--v-theme-grey-blue));
  background-color: rgb(var(--v-theme-grey-brown));
  color: rgb(var(--v-theme-grey-brown));
}
.hover-item {
  .package-name {
    background-color: rgb(var(--v-theme-primary));
    color: #ffff !important;
  }
  .light-blue {
    background-color: rgb(var(--v-theme-light-blue)) !important;
  }
}
.pricing:deep(img) {
  width: 26px !important;
}
.pricing-selected {
  background-color: rgb(var(--v-theme-blue-purple)) !important;
  color: rgb(var(--v-theme-white)) !important;
}
.indent {
  text-indent: 10px;
}
.package-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  padding: 15px;
  border-top-right-radius: 9px !important;
  border-top-left-radius: 9px !important;
  background-color: rgb(var(--v-theme-light-brown));
  color: rgb(var(--v-theme-primary));
}
.active-package-name {
  background-color: rgb(var(--v-theme-primary)) !important;
  color: white !important;
}
.divider {
  background-color: rgb(var(--v-theme-light-brown));
  color: rgb(var(--v-theme-light-brown));
}
.divider-active {
  background-color: rgb(var(--v-theme-grey-blue)) !important;
  color: rgb(var(--v-theme-grey-blue)) !important;
}
.active-values {
  background-color: rgb(var(--v-theme-light-blue)) !important;
}
.module-label-col {
  width: 100%;
  height: 100%;
  border-left: 1px solid rgb(var(--v-theme-grey-blue));
  border-bottom: 1px solid #f3f2f277;
}
.column-border {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
  border-left: 1px solid rgb(var(--v-theme-light-gray));
  border-top: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-0 {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
  border-top: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-inclusion-name {
  height: 100%;
  border-left: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-inclusion {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
  border-left: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-inclusion-0 {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
}
.features-index-0 {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
  border-top: 1px solid rgb(var(--v-theme-light-gray));
}
.features-item {
  height: 100%;
  margin: auto;
  border-top: 1px solid rgb(var(--v-theme-light-gray));
  border-left: 1px solid rgb(var(--v-theme-light-gray));
  border-right: 1px solid rgb(var(--v-theme-light-gray));
}
.module-index-0 {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
  border-bottom: 1px solid rgb(var(--v-theme-light-gray));
}
.module-first {
  border-left: 1px solid rgb(var(--v-theme-light-gray));
  border-right: 1px solid rgb(var(--v-theme-light-gray));
}
.package-selected {
  background-color: rgb(var(--v-theme-light-blue));
  margin-top: -1px;
}
.help {
  position: absolute;
}
:deep(.v-tooltip.v-overlay .v-overlay__content) {
  color: red !important;
}
.discount-label {
  position: absolute;
  z-index: 10;
  // margin-left: 13em;
  margin-top: -1.2em;
}
.mobile-package {
  border-radius: 10px;
  border-bottom: 1px solid rgb(var(--v-theme-light-gray));
}
.mobile-last-border {
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
  border-bottom: 1px solid #eee;
}
.column-border-add-ons {
  height: 100%;
  border-left: 1px solid rgb(var(--v-theme-light-gray));
  border-right: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-0-add-ons {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-inclusion-addons {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
  border-left: 1px solid rgb(var(--v-theme-light-gray));
  border-bottom: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-inclusion-addons-0 {
  height: 100%;
  border-right: 1px solid rgb(var(--v-theme-light-gray));
  border-bottom: 1px solid rgb(var(--v-theme-light-gray));
}
.column-border-inclusion-name-addons {
  height: 100%;
  border-left: 1px solid rgb(var(--v-theme-light-gray));
  border-bottom: 1px solid rgb(var(--v-theme-light-gray));
}
</style>