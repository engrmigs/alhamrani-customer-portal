<template>
  <v-app id="inspire">
    <Navigation
      v-if="!exception.includes($route.name) && showNav"
      v-model="scrollCount" />
    <v-main>
      <v-container v-if="scroll.loading || (loading && $route.name !== 'Loading Screen')">
        <v-row class="py-12">
          <v-col
            cols="12"
            class="pa-0">
            <v-skeleton-loader
              v-for="i in 2"
              :key="i"
              type="card" />
          </v-col>
        </v-row>
      </v-container>
      <router-view v-else/>
    </v-main>
    <OrderItem />
    <BaseSnackbar />
    <BaseDialog />
    <BasePageLoading />
  </v-app>
</template>
<script setup>
import Navigation from "@/layout/navigation.vue"
import BaseSnackbar from '@/components/reusables/BaseSnackbar.vue'
import BaseDialog from '@/components/reusables/BaseDialog.vue'
import BasePageLoading from '@/components/reusables/BasePageLoading.vue'
import OrderItem from '@/components/products/details/order-item.vue'
import { onBeforeMount, ref } from "vue"
import { ScrollStore } from "@/stores/account"
const { scroll } = ScrollStore()
const scrollCount = ref(0)
const loading = ref(false)
const exception = [
  'Track Order',
  'Loading Screen'
]
const showNav = ref(false)
onBeforeMount(() => {
  setTimeout(() => {
    showNav.value = true
  }, 500)
})
</script>
<style lang="scss">
@import "@/css/app.scss";
</style>