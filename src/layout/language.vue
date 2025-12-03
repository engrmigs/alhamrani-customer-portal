<template>
  <v-menu location="bottom">
    <template #activator="{ props }">
      <BaseButton
        class="mx-2 btn"
        :color="scrollCount ? 'black' : 'white'"
        variant="outlined"
        v-bind="props">
        <v-avatar size="x-small">
          <v-img
            contain
            width="15px"
            :src="lang.icon" />
        </v-avatar>
        <div class="size-14 ml-1 text-uppercase">{{ lang.code }}</div>
      </BaseButton>
    </template>
    <v-list density="compact">
      <v-list-item
        v-for="(item, i) in languageList"
        :key="i"
        @click="changeLanguage(item)"
        :active="item.name === lang.name">
        <template #title>
          <div class="d-flex align-center">
            <v-avatar size="x-small">
              <v-img
                contain
                width="15px"
                :src="item.image" />
            </v-avatar>
            <div class="size-15 ml-2">{{ item.name }}</div>
          </div>
        </template>
      </v-list-item>
    </v-list>
  </v-menu>
</template>
<script setup>
import BaseButton from '@/components/reusables/BaseButton.vue'
import { DialogStore } from '@/stores/dialog.js'
import { LangStore, LanguagesStore } from '@/stores/language.js'
import { SnackbarStore } from '@/stores/snackbar'
const { showSnackbar } = SnackbarStore()
const { lang } = LangStore()
const { pageLoading } = DialogStore()
const { setLanguage } = LanguagesStore()
const props = defineProps({
  scrollCount: [Number, String]
})
const languageList = [
  {
    code: "en",
    name: "English",
    image: "https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/us.svg"
  },
  {
    code: "ar",
    name: "Arabic",
    image: "https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/sa.svg"
  }
]
const changeLanguage = async (args = '') => {
  if(args.name === lang.name) return
  pageLoading.show = true
  pageLoading.message = 'Please wait while loading the translations.'
  setTimeout(() => {
    pageLoading.show = false
    pageLoading.message = ''
    showSnackbar({ color: 'primary', msg: `Language successfully changed to ${args.name}` })
    setLanguage({
      code: args.code,
      name: args.name,
      icon: args.image
    })
   
  }, 1000)
}
</script>
<style scoped lang="scss">
.btn {
  position: relative;
  z-index: 0;
}
</style>