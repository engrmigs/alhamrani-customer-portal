import { createRouter, createWebHistory } from "vue-router"
import routes from "./route"
import Api from '@/api'
import { LanguagesStore, LangStore } from '@/stores/language.js'
import { ScrollStore, AccountStore } from "@/stores/account"
import { AccountProfile } from "@/components/account/store/profile"
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})
router.beforeEach(async (to, from, next) => {
  const { setLanguage } = LanguagesStore()
  const { lang } = LangStore()
  const { account } = AccountStore()
  const { scroll } = ScrollStore()
  setLanguage({
    code: lang.code,
    name: lang.name,
    icon: lang.icon,
  })
  // if(!to.meta.private) if(account.token) next('/products')
  if (to.meta.private) {
    const { setAccountProfile } = AccountProfile()
    const API = new Api()
    scroll.loading = true
    const { ok, data } = await API.call({
      private: true,
      endPoint: 'api/v1/my-info',
    })
    scroll.loading = false
    if(!ok) next('/')
    if(!['Privacy Policy Version 2'].includes(from.name)) setAccountProfile(data.data)
    next()
  } else next()
})
export default router