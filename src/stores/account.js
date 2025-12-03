import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
export const AccountStore = defineStore('account-profile-store', () => {
  const router = useRouter()
  const account = reactive({
    clientId: "6675200c60afcef1ad0d0912",
    projectId: "6dc984b9668b4b69a49ee2d280eb5d27",
    projectName: '',
    branches: [],
    modules: [],
    initial: '',
    profile: {},
    token: '',
    accountType: '',
    industryType: '',
    hasAccountAccess: false
  })
  const condition = reactive({
    privacy: false,
    agree: false
  })
  const cart = reactive({
    count: 0,
    discountCode: {
      value: '',
      msg: '',
      name: ''
    },
    isAutomaticDiscount: false
  })
  const destroyAccount = (isLogin = false) => {
    account.projectName = ''
    account.branches = []
    account.modules = []
    account.initial = ''
    account.profile = {}
    account.token = ''
    account.hasAccountAccess = false
    account.accountType = ''
    account.industryType = ''
    account.loadingSignup = false
    cart.count = 0
    if(!isLogin) router.push('/')
  }
  return {
    account,
    cart,
    condition,
    destroyAccount
  }
}, { persist: true })

export const ScrollStore = defineStore('scroll-store', () => {
  const order = reactive({
    loading: false,
    productPrice: 0,
    hasVariant: false,
    productName: '',
    variant: {
      name: 'None'
    },
    item: '',
    addOns: []
  })
  const scroll = reactive({
    contact: false,
    count: 0,
    height: '',
    loading: false
  })
  return {
    scroll,
    order
  }
}, { persist: false })