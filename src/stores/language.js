import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
export const LangStore = defineStore('lang-store', () => {
  const lang = reactive({
    code: 'en',
    name: 'English',
    icon: 'https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/us.svg'
  })
  return {
    lang
  }
}, { persist: true })

export const LanguagesStore = defineStore('languages-store', () => {
  const { lang } = LangStore()
  const languages = ref({})
  const setLanguage = async (args) => {
    lang.code = args.code
    lang.name = args.name
    lang.icon = args.icon
    const json = await fetch('/languages/languages.json')
    const body = await json.json()
    languages.value = body.languages
  }
  const language = (args) => {
    return languages?.value?.[args]?.[lang.code] || args
  }
  return {
    language,
    setLanguage
  }
})
