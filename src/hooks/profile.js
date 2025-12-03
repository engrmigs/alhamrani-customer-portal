import { AccountProfile } from "@/components/account/store/profile"
import { AccountStore } from "@/stores/account"
import { accountStore } from '@/components/checkout/store/account-information'
import { paymentMethodsStore } from '@/components/checkout/store/payment-method'
import { shippingStore } from '@/components/checkout/store/shipping-information'
import { formStepper } from '@/components/checkout/store/stepper'
export const profileSetter =  (args = {}) => {
  const { setAccountProfile } = AccountProfile()
  const { setProfileStorage } = AccountStore()
  setAccountProfile(args)
  setProfileStorage(args)
}
export const resetChckoutDetails =  () => {
  const { resetAccountForm } = accountStore()
  const { resetPaymentForm } = paymentMethodsStore()
  const { resetAddressForm } = shippingStore()
  const { resetStepper } = formStepper()
  resetAccountForm()
  resetAddressForm(true)
  resetPaymentForm()
  resetStepper()
}
