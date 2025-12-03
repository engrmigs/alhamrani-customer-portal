<template>
<v-container
  data-aos="fade-up"
  data-aos-duration="1500"
  data-aos-once="true">
  <v-row class="mt-8">
    <Banner />
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6"
      class="mt-6"
      :class="{'pl-16': $vuetify.display.mdAndUp}">
      <v-row>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="text-center">
          <div class="title">{{ $lang('Welcome Back!') }}</div>
          <div class="size-15 my-5">
            {{ $lang('Need an account?') }}
            <span
              class="link w-600"
              @click="goToSignin">
              {{ $lang('Register') }}
            </span>
            {{ $lang('here') }}
          </div>
          <Divider
            :count="1"
            class="my-7"/>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-6">
          <v-row>
            <v-col
              cols="5"
              sm="4"
              md="4"
              lg="4">
              <div class="size-15 mt-n5">{{ $lang('Mobile Number') }} <span class="text-red">*</span></div>
              <BaseSelect
                class="mobile-code"
                item-value="dialCodes"
                item-title="name"
                variant="underlined"
                :clearable="false"
                :return-object="false"
                v-model="form.mobile.dialCode"
                :items="countryCodes"
                @blur="changeNumber('mobile')"
                @update:model-value="changeNumber('mobile')">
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
                  <span class="ml-12 mt-n2">{{ item.raw.dialCodes }}</span>
                </template>
              </BaseSelect>
            </v-col>
            <v-col
              cols="7"
              sm="8"
              md="8"
              lg="8">
              <BaseInput
                label="e.g 11 12345678"
                reg-ex="numbers"
                :max="10"
                :error-messages="form.mobile.msg"
                @blur="validateInput(form, 'mobile')"
                @keyup="validateInput(form, 'mobile')"
                v-model="form.mobile.value"
                :loading="form.mobile.loading" />
            </v-col>
          </v-row>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-n5">
          <div class="d-flex justify-space-between">
            <div>{{ $lang('Password') }} <span class="text-red">*</span></div>
            <BaseButton
              @click="showPassword = !showPassword"
              class="mt-n3"
              variant="text"
              :icon="showPassword ? 'mdi-eye' : 'mdi-eye-off-outline'" />
          </div>
          <BaseInput
            class="mt-n1"
            required
            :label="$lang('Type in your password')"
            :type="showPassword ? 'text' : 'password'"
            :error-messages="form.password.msg"
            @blur="validateInput(form, 'password')"
            @keyup="validateInput(form, 'password')"
            v-model="form.password.value"
            :loading="form.password.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-n3 text-center">
          <BaseInlineError
            class="mt-n12"
            v-model="form.errorMsg"/>
          <BaseButton
            block
            color="black"
            class="py-6"
            :loading="form.loading"
            :disabled="!validateInput(form)"
            @click="validateLogin">
            <template #default>
              <div class="size-15 w-600">{{ $lang('Continue') }}</div>
            </template>
          </BaseButton>
          <BaseButton
            color="black"
            variant="text"
            class="mt-4"
            @click="showForgotPassword = true">
            <template #default>
              <div class="size-14 w-700">{{ $lang('Forgot Password') }}</div>
            </template>
          </BaseButton>
        </v-col>
      </v-row>
    </v-col>
    <ForgotPassword v-model="showForgotPassword"/>
  </v-row>
</v-container>
</template>
<script setup>
import Api from '@/api'
import { countryCodes } from '@/utility/country-code'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import BaseInlineError from "@/components/reusables/BaseInlineError.vue"
import BaseButton from "@/components/reusables/BaseButton.vue"
import ForgotPassword from './forgot-password/modal-form.vue'
import Banner from './banner'
import Divider from './divider'
import { validateInput } from "@/utility/helpers"
import { AccountStore } from '@/stores/account'
import { AccountProfile } from '@/components/account/store/profile'
import { computed, ref, reactive, onMounted } from "vue"
import { useRouter } from 'vue-router'
const router = useRouter()
const { account, cart } = AccountStore()
const { setAccountProfile } = AccountProfile()
const API = new Api()
const props = defineProps({
  modelValue: Boolean
})
const emit = defineEmits(['update:model-value', 'success-login'])
const showForgotPassword = ref(false)
const showPassword = ref(false)
const form = reactive({
  loading: false,
  errorMsg: '',
  mobile: {
    value: '',
    required: true,
    dialCode: '+966'
  },
  password: {
    value: '',
    required: true
  }
})
const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
onMounted(() => {
  if(import.meta.env.MODE === 'development') {
    form.mobile.value = '91817171'
    form.password.value = 'Yondu@123!'
  }
})
const changeNumber = () => form.mobile.value = ''
const validateLogin = async () => {
  form.loading = true
  const { ok, error, data } = await API.call({
    name: 'login',
    method: 'post',
    endPoint: 'api/v1/auth/login',
    data: {
      mobileNumber: `${form.mobile.dialCode} ${form.mobile.value}`,
      password: form.password.value,
      projectId: account.projectId,
    }
  })
  form.loading = false
  if(!ok) {
    form.errorMsg = error.data.data.description
    return
  }
  const profile = data.data
  setAccountProfile(profile)
  account.branches = profile.branches
  account.modules = profile.modules
  account.initial = `${profile?.firstName[0]?.toUpperCase()}${profile?.lastName[0]?.toUpperCase()}`
  account.profile = {
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    mobile: profile.mobileNumber,
    role: profile.roleName,
    roleId: profile.roleId,
    status: profile.status,
  }
  account.projectId = profile.projectId
  account.projectName = profile.projectName
  account.token = profile.token
  account.accountType = profile.businessType
  account.industryType = profile?.industryType
  show.value = false
  fetchItemCart()
  router.push('/products')
}
const fetchItemCart = async () => {
  const { ok, data } = await API.call({
    private: true,
    endPoint: `api/v1/my-cart`
  })
  if(!ok) return
  cart.count = data.data.items?.length
}
const goToSignin = () => {
  router.push('/sign-up')
  show.value = false
}
</script>
<style lang="scss" scoped>
.title {
  font-size: 2em;
  font-weight: 700;
}
.forgot-label {
  font-size: 1.25em;
}
.mobile-code :deep(.v-field) {
  padding: 5px 0px;
}
.card {
  border: 2.5px solid black !important;
  border-radius: 10px !important;
  padding: 20px 10px;
  margin-top: 15px;
}
.error-pop:after {
  right: 50%;
}
</style>