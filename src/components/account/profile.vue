<template>
  <div>
    <div
      data-aos="fade-up"
      data-aos-duration="2000"
      class="card py-6 px-6">
      <v-row
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
        class="justify-center initial">
        <v-col
          cols="12"
          class="text-center">
          <v-avatar
            class="size-40 w-700 avatar"
            color="primary"
            size="100px">
            {{ account.initial }}
          </v-avatar>
          <div class="size-28 mt-1 w-700">
            {{ account.profile.firstName }} {{ account.profile.lastName }}
          </div>
        </v-col>
      </v-row>
      <ActionsButton
        :title="$lang('Account Information')"
        save-text="Save"
        v-model="isEdit"
        :loading="formAddress.loading || form.loading"
        :disabled="!validateInput(form) || !validateInput(formAddress)"
        @cancel="isEdit = false"
        @save="updateProfile"/>
      <v-row
        :no-gutters="!isEdit"
        class="mt-0">
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            reg-ex="letters"
            v-model="form.firstName.value"
            :error-messages="form.firstName.msg"
            @keyup="inputChecker('firstName')">
            <template #prepend>
              <img src="/order-form/user.svg" />
            </template>
            <template #label>
              <div>{{ $lang('First Name') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            reg-ex="letters"
            v-model="form.lastName.value"
            :error-messages="form.lastName.msg"
            @keyup="inputChecker('lastName')">
            <template #prepend>
              <img src="/order-form/user.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Last Name') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <v-row>
            <v-col
              cols="5"
              sm="3"
              md="4"
              lg="4">
              <BaseSelect
                :readonly="!isEdit"
                class="mt-2"
                item-value="dialCodes"
                item-title="name"
                variant="underlined"
                :clearable="false"
                :return-object="false"
                v-model="form.mobile.dialCode"
                :items="countryCodes"
                @blur="changeNumber('mobile')"
                @keyup="changeNumber('mobile')">
                <template #prepend>
                  <img src="/order-form/mobile.svg" />
                </template>
                <template #item="{props, item}">
                  <v-list-item
                    class="country-item"
                    v-bind="props">
                    <img
                      class="flag-option"
                      :src="item.raw.image" />
                    <span class="country-code">{{ item.raw.dialCodes }}</span>
                  </v-list-item>
                </template>
                <template #selection="{item}">
                  <img
                    class="flag mt-n2"
                    :src="item.raw.image" />
                  <span class="ml-11 mt-n2">{{ item.raw.dialCodes }}</span>
                </template>
              </BaseSelect>
            </v-col>
            <v-col
              cols="7"
              sm="9"
              md="8"
              lg="8">
              <BaseInput
                :readonly="!isEdit"
                reg-ex="numbers"
                :error-messages="form.mobile.msg"
                @blur="inputChecker('mobile')"
                @keyup="inputChecker('mobile')"
                v-model="form.mobile.value"
                variant="outlined"
                :loading="form.mobile.loading">
                <template #label>
                  <div>{{ $lang('Contact Number') }} <span class="text-red">*</span></div>
                </template>
              </BaseInput>
            </v-col>
          </v-row>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            :disabled="isEmail"
            v-model="form.email.value"
            :error-messages="form.email.msg"
            @blur="inputChecker('email')"
            @keyup="inputChecker('email')">
            <template #prepend>
              <img src="/order-form/mail.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Email Address') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="8"
          sm="9"
          md="4"
          lg="4"
          :class="{'pl-12': $vuetify.display.mdAndUp}"
          v-if="account.accountType === 'business'">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.crNumber.msg"
            @blur="inputChecker('crNumber')"
            @keyup="inputChecker('crNumber')"
            v-model="form.crNumber.value">
            <template #prepend>
              <img src="/order-form/brief-case.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Commercial Registration Number') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="4"
          sm="3"
          md="2"
          lg="2"
          class="px-1"
          :class="{'pr-12': $vuetify.display.mdAndUp}"
          v-if="account.accountType === 'business'">
          <BaseButton
            block
            height="46px"
            :color="!form.crNumber.value ? 'grey' : 'black'"
            :disabled="!form.crNumber.value || !isEdit"
            :loading="form.crNumber.loading"
            @click="fetchCrnDetails">
            <template #default>
              <v-progress-circular
                v-if="form.crNumber.loading"
                color="white"
                size="25"
                width="2"
                indeterminate />
              <div
                v-else
                class="size-16 text-capitalize">
                {{ $lang('Get Details') }}
              </div>
            </template>
          </BaseButton>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}"
          v-if="account.accountType === 'freelance'">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.freelanceId.msg"
            @blur="inputChecker('freelanceId')"
            @keyup="inputChecker('freelanceId')"
            v-model="form.freelanceId.value">
            <template #prepend>
              <img src="/order-form/brief-case.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Freelance ID') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            :error-messages="form.arabicName.msg"
            @blur="inputChecker('arabicName')"
            @keyup="inputChecker('arabicName')"
            v-model="form.arabicName.value">
            <template #prepend>
              <img src="/order-form/user.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Business Name (Arabic)') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            :error-messages="form.businessName.msg"
            @blur="inputChecker('businessName')"
            @keyup="inputChecker('businessName')"
            v-model="form.businessName.value">
            <template #prepend>
              <img src="/order-form/user.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Business Name (English)') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            disabled
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.industry.msg"
            @blur="inputChecker('industry')"
            @keyup="inputChecker('industry')"
            v-model="form.industry.value">
            <template #prepend>
              <img src="/order-form/industry.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Industry') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.iban.msg"
            @blur="inputChecker('iban')"
            @keyup="inputChecker('iban')"
            v-model="form.iban.value">
            <template #prepend>
              <img src="/order-form/iban.svg" />
            </template>
            <template #label>
              <div>{{ $lang('IBAN') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.ownersName.msg"
            @blur="inputChecker('ownersName')"
            @keyup="inputChecker('ownersName')"
            v-model="form.ownersName.value">
            <template #prepend>
              <img src="/order-form/passport.svg" />
            </template>
            <template #label>
              <div>{{ $lang("Owner's Name") }}</div>
            </template>
          </BaseInput>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="6"
          lg="6"
          :class="{'px-12': $vuetify.display.mdAndUp}">
          <BaseInput
            :readonly="!isEdit"
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.nationalId.msg"
            @blur="inputChecker('nationalId')"
            @keyup="inputChecker('nationalId')"
            v-model="form.nationalId.value">
            <template #prepend>
              <img src="/order-form/passport.svg" />
            </template>
            <template #label>
              <div>{{ $lang('National ID') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
      </v-row>
      <Address :is-edit="isEdit"/>
    </div>
  </div>
</template>
<script setup>
import Api from '@/api'
import ActionsButton from './actions-buttons'
import { countryCodes } from '@/utility/country-code'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import Address from './address.vue'
import { validateInput, isEmailValid } from '@/utility/helpers'
import { SnackbarStore } from '@/stores/snackbar'
import { AccountStore } from '@/stores/account'
import { AccountProfile } from '@/components/account/store/profile'
import { AddressStore } from '@/components/account/store/address'
import { ref, computed } from 'vue'
const { form } = AccountProfile()
const { account } = AccountStore()
const { showSnackbar } = SnackbarStore()
const { formAddress } = AddressStore()
const API = new Api()
const emit = defineEmits(['getDetails'])
const isEdit = ref(false)
const isEmail = computed(() => isEmailValid(account.profile.email))
const fetchCrnDetails = async() => {
  form.crNumber.loading = true
  const { ok, error, data } = await API.call({
    method: 'GET',
    url: `https://api.wathq.sa/commercial-registration/fullinfo/${form.crNumber.value}?language=en`,
    externalApi: true,
    headers: { apiKey: import.meta.env.VITE_CRN_KEY }
  })
  form.crNumber.loading = false
  if(!ok) {
    form.crNumber.msg = error.data.message
    form.arabicName.value = ''
    // form.industry.value = ''
    form.nationalId.value = ''
    // form.email.value = ''
    // form.mobile.value = ''
    return
  }
  form.arabicName.value = data.name
  // form.industry.value = data.entityType?.name
  form.nationalId.value = data.crNationalNumber
  if(data.headquarterCityName) formAddress.city.value = data.headquarterCityName
  // const address = data.address
  // const national = address.national
  // const general = address.general
  // if(national) {
  //   formAddress.province.value = national.districtName
  //   formAddress.city.value = national.city
  //   formAddress.street.value = national.streetName
  //   formAddress.nationalAddress.value = general?.address
  // }
  // if(general.email) form.email.value = general.email
  // form.mobile.value = general.telephone1
}
const updateProfile = async() => {
  form.loading = true
  let payload = {
    firstName: form.firstName.value,
    lastName: form.lastName.value,
    crNumber: form.crNumber.value,
    businessName: form.businessName.value,
    industryType: form.industry.value,
    nationalId: form.nationalId.value,
    iban: form.iban.value,
    freelanceId: form.freelanceId.value,
    mobileNumber: `${form.mobile.dialCode}-${form.mobile.value}`,
    withOrderUpdate: false
  }
  if(!account.profile.email) {
    const isEmailAddressValid = await isValidEmailAddress()
    if(!isEmailAddressValid) {
      form.email.msg = 'Email address already exists.'
      form.loading = false
      return
    }
    Object.assign(payload, { email: form.email.value })
  }
  const {ok, error } = await API.call({
    private: true,
    method: 'PUT',
    endPoint: 'api/v1/my-info',
    data: payload
  })
  form.loading = false
  if(!ok) {
    showSnackbar({
      color: 'error',
      msg: error.data.message
    })
    return
  }
  account.profile.email = form.email.value
  updateAddress()
}
const isValidEmailAddress = async () => {
  const { ok, error } = await API.call({
    private: true,
    endPoint: `api/v1/auth/verify/admin?email=${form.email.value}`,
  })
  if(!ok) {
    if(error.status === 409) return false
    return false
  }
  return true
}
const updateAddress = async () => {
  formAddress.loading = true
  const endPoint = !formAddress.id ? '' : `/${formAddress.id}`
  const { ok, error } = await API.call({
    private: true,
    method: formAddress.id ? 'put' : 'post',
    endPoint: `api/v1/my-info/addresses${endPoint}`,
    data: {
      label: formAddress.addressType.value?.id,
      countryCode: formAddress.country.value?.code,
      provinceCode: formAddress.province.value,
      cityCode: formAddress.city.value,
      addressLine1: formAddress.street.value,
      addressLine2: formAddress.nationalAddress.value,
      zipCode: '000'
    }
  })
  formAddress.loading = false
  if(!ok) {
    showSnackbar({
      color: 'primary',
      msg: error.data.message
    })
    return
  }
  isEdit.value = false
  showSnackbar({
    color: 'primary',
    msg: 'Account information successfully updated.'
  })
}
const inputChecker = (key = '') => {
  if(!isEdit.value) return
  validateInput(form, key)
}
const changeNumber = (key = '') => {
  validateInput(form, key)
  form[key].value = ''
}
</script>
<style scoped>
.card {
  border-radius: 10px;
  margin-top: 100px;
  box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 3px;
}
.initial {
  margin-top: -90px;
}
.avatar {
  border: 5px solid #FFFFFF;
}
</style>