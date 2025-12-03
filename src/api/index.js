import axios from "axios"
import { AccountStore } from "@/stores/account"
export default class API {
  Profile = AccountStore()
  url = ''
  token = ''
  constructor(args = {}) {
    // this.url = args.url || '/dynamic/aapi/active-call-csas.json'
    this.url = args.url || this.#getEnv()
    this.token = args.token || ''
  }
  async call (args) {
    const baseURL = !args.externalApi ? `${this.url}/${args.endPoint || ''}` : args.url
    return this.#server(args, baseURL)
  }
  async #server(args = {}, baseURL = '') {
    try {
      let headers = args.headers || {}
      if(args.private) {
        const token = this.Profile.account.token
        Object.assign(headers, {
          Authorization: `Bearer ${this.token || token}`
        })
      }
      let config = {
        method: args.method || 'GET',
        baseURL: baseURL,
        data: args.data,
        params: args.params,
        headers: headers,
        onUploadProgress: args.onUploadProgress
      }
      const response = await axios(config)
      return { ok: true, data: response.data }
    } catch (err) {
      const errorCode = err.response?.status
      if(errorCode === 401 && args.name !== 'login') this.Profile.destroyAccount(args?.isLogin)
      return { ok: false, error: err.response }
    }
  }
  #getEnv () {
    const domain = document.location.origin
    switch (domain) {
      case 'http://localhost:8081':
        return import.meta.env.VITE_DEV
        // return import.meta.env.VITE_PROD
      case 'http://localhost:8080':
        return import.meta.env.VITE_DEV
      case 'https://onboarding-pos-dev.yondu.tech':
        return import.meta.env.VITE_DEV
      case 'https://onboarding.au.yondu.tech':
        return import.meta.env.VITE_STAGING
      case 'https://onboarding.ateon.tech':
        return import.meta.env.VITE_PROD
      default:
        break;
    }
  }
}