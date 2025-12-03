import { AccountStore } from '@/stores/account'
import Api from '@/api'
const API = new Api()
export const fetchItemCart = async () => {
  const { cart } = AccountStore()
  const { ok, data } = await API.call({
    private: true,
    url: '/dynamic/aapi/active-call-orfs.json',
    endPoint: `api/v1/my-cart`,
    params: { countOnly: true }
  })
  if(!ok) return false
  cart.count = data.data.items?.reduce((a, { quantity }) => a + quantity, 0) || 0
  return data.data.items
}