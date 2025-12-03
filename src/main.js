import App from "./App.vue"
import { createApp } from "vue"
import { registerPlugins } from "@/plugins"
import "aos/dist/aos.css"
import AOS from "aos"
import stores from './stores'
import { createI18n } from "vue-i18n"
import vue3GoogleLogin from 'vue3-google-login'
import { LanguagesStore } from '@/stores/language.js'
const i18n = createI18n({
  locale: "en",
  messages: {
    en: {},
    jp: {}
  }
})
const app = createApp(App)
registerPlugins(app)
app
  .use(i18n)
  .use(stores)
  .use(AOS.init())
  .use(vue3GoogleLogin, {
    clientId: '644163607258-mum86b1g67knlto278hqepo77a1p6p35.apps.googleusercontent.com'
  })
  .mount("#app")
const { language } = LanguagesStore()
app.config.globalProperties.$lang = language