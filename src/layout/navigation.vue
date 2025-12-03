<template>
  <v-app-bar
    app
    class="py-3 helvetica scrolled"
    :elevation="elevation"
    :color="navigatioColor">
    <v-container :fluid="$vuetify.display.mdAndDown">
      <v-row
        no-gutters
        class="justify-center">
        <v-col
          cols="6"
          sm="8"
          md="8"
          lg="8">
          <v-img
            cover
            @click="$router.push('/products')"
            class="pointer"
            width="115px"
            :src="`/navigation/logo-${logoColor}.png`" />
        </v-col>
        <v-col
          cols="6"
          sm="4"
          md="4"
          lg="4"
          class="d-flex justify-end align-center"
          v-if="account.token">
          <CartButton
            @to-cart="goToCart()"
            :badge="cart.count"
            :scroll-count="scroll.count"/>
          <Language :scroll-count="scroll.count"/>
          <v-menu location="bottom">
            <template v-slot:activator="{ props }">
              <BaseButton
                v-bind="props"
                icon
                color="primary-yellow"
                variant="flat"
                size="35px">
                <template #default>
                  <div class="size-12 w-700">{{ account?.initial }}</div>
                </template>
              </BaseButton>
            </template>
            <v-list density="compact">
              <v-list-item
                :title="$lang('My Orders')"
                @click="redirectTo({ route: '/my-orders' })" />
              <v-list-item
                :title="$lang('My Account')"
                @click="redirectTo({ route: '/my-account' })" />
              <v-list-item
                :title="$lang('Log Out')"
                @click="logout" />
            </v-list>
          </v-menu>
        </v-col>
        <v-col
          v-else
          cols="6"
          sm="4"
          md="4"
          lg="4"
          class="d-flex justify-end align-center">
          <CartButton
            @to-cart="goToCart()"
            :badge="0"
            :scroll-count="scroll.count"/>
          <Language :scroll-count="scroll.count"/>
          <BaseButton
            class="text-capitalize"
            color="primary-yellow"
            rounded="medium"
            @click="router.push('/login')">
            <template #default>
              <div class="size-15 w-600">{{ $lang('Log In') }}</div>
            </template>
          </BaseButton>
        </v-col>
      </v-row>
    </v-container>
  </v-app-bar>
</template>
<script setup>
import BaseButton from '@/components/reusables/BaseButton.vue'
import CartButton from './cart-button'
import Language from './language'
import { AccountStore, ScrollStore } from "@/stores/account"
import { computed, onMounted } from "vue"
import { useRouter, useRoute } from 'vue-router'
const { account, destroyAccount, cart } = AccountStore()
const { scroll } = ScrollStore()
const router = useRouter()
const route = useRoute()
const props = defineProps({
  modelValue: [Number, String]
})
const logoColor = computed(() => {
  return scroll.count > 0 
    ? 'black'
    : route.name === 'Product Details'
      ? 'black'
      : 'white'
})
const navigatioColor = computed(() => {
  return scroll.count > 0 
    ? 'white'
    : route.name === 'Product Details'
      ? '#d8dcfe'
      : '#121414'
})
const elevation = computed(() => {
  return scroll.count > 0 
    ? 4
    : route.name === 'Product Details'
      ? 0
      : 0
})
const emit = defineEmits(['update:model-value'])
onMounted(() => {
  setTimeout(() => {
    window.onscroll = () => {
      scroll.count = window.scrollY
      emit('update:model-value', scroll.count)
    }
  }, 300)
})
const logout = () => {
  router.push('/login')
  destroyAccount(true)
}
const goToCart = () => {
  if(!account.token) {
    router.push('/login')
    return
  }
  router.push('/cart')
}
const redirectTo = (args) => router.push(args.route)
</script>
<style scoped lang="scss">
.scrolled {
  transition: .3s ease-in-out;
}
</style>
