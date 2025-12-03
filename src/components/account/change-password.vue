<template>
<v-card
  data-aos="fade-up"
  data-aos-duration="2000"
  class="card px-5 py-6">
  <ActionsButton
    :title="$lang('Password')"
    :save-text="$lang('Change Password')"
    v-model="isEdit"
    :loading="form.loading"
    :disabled="!form.valid || !isValid"
    :error-msg="form.errorMsg"
    @cancel="cancelEdit"
    @save="updatePassword"/>
  <v-form v-model="form.valid">
    <v-row
      :no-gutters="!isEdit"
      :class="{'px-10': $vuetify.display.mdAndUp}">
      <v-col
        cols="12"
        md="7"
        lg="7"
        sm="12">
        <div class="size-15">{{ $lang('Please enter your current password to change your password') }}</div>
        <v-row
          :no-gutters="!isEdit"
          class="mt-6">
          <v-col
            cols="4"
            md="4"
            sm="4">
            <div class="my-2 size-15">{{ $lang('Current Password') }} <span class="text-error">*</span></div>
          </v-col>
          <v-col
            cols="8"
            md="8"
            sm="8">
            <BaseInput
              :readonly="!isEdit"
              :type="form.currentPassword.isPassword ? 'text' : 'password'"
              v-model="form.currentPassword.value"
              :error-messages="form.currentPassword.msg"
              @blur="validateFormInput('currentPassword')"
              @keyup="validateFormInput('currentPassword')">
              <template #append-inner>
                <BaseButton
                  variant="text"
                  icon
                  color="black"
                  size="35px"
                  :disabled="!isEdit"
                  @click="showPassword('currentPassword')">
                  <template #default>
                    <v-icon>{{ form.currentPassword.isPassword ? 'mdi-eye' : 'mdi-eye-off-outline' }}</v-icon>
                  </template>
                </BaseButton>
              </template>
            </BaseInput>
          </v-col>
        </v-row>
        <v-row :no-gutters="!isEdit">
          <v-col
            cols="4"
            md="4"
            sm="4">
            <div class="my-2 size-15">{{ $lang('New Password') }} <span class="text-error">*</span></div>
          </v-col>
          <v-col
            cols="8"
            md="8"
            sm="8">
            <BaseInput
              :readonly="!isEdit"
              :type="form.password.isPassword ? 'text' : 'password'"
              v-model="form.password.value"
              :min="form.password.min"
              :error-messages="form.password.msg"
              @blur="isPasswordMatch(form.password.value, 'password', 'confirmPassword')"
              @keyup="isPasswordMatch(form.password.value, 'password', 'confirmPassword')">
              <template #append-inner>
                <BaseButton
                  variant="text"
                  icon
                  size="35px"
                  color="black"
                  :disabled="!isEdit"
                  @click="showPassword('password')">
                  <template #default>
                    <v-icon>{{ form.password.isPassword ? 'mdi-eye' : 'mdi-eye-off-outline' }}</v-icon>
                  </template>
                </BaseButton>
              </template>
            </BaseInput>
          </v-col>
        </v-row>
        <v-row :no-gutters="!isEdit">
          <v-col
            cols="4"
            md="4"
            sm="4">
            <div class="my-2 size-15">{{ $lang('Confirm Password') }} <span class="text-error">*</span></div>
          </v-col>
          <v-col
            cols="8"
            md="8"
            sm="8">
            <BaseInput
              :readonly="!isEdit"
              :type="form.confirmPassword.isPassword ? 'text' : 'password'"
              v-model="form.confirmPassword.value"
              :min="form.confirmPassword.min"
              :error-messages="form.confirmPassword.msg"
              @blur="isPasswordMatch(form.confirmPassword.value, 'confirmPassword', 'password')"
              @keyup="isPasswordMatch(form.confirmPassword.value, 'confirmPassword', 'password')">
              <template #append-inner>
                <BaseButton
                  variant="text"
                  icon
                  color="black"
                  size="35px"
                  :disabled="!isEdit"
                  @click="showPassword('confirmPassword')">
                  <template #default>
                    <v-icon>{{ form.confirmPassword.isPassword ? 'mdi-eye' : 'mdi-eye-off-outline' }}</v-icon>
                  </template>
                </BaseButton>
              </template>
            </BaseInput>
          </v-col>
        </v-row>
      </v-col>
      <v-col
        cols="12"
        md="5"
        sm="12"
        lg="5"
        :class="{'px-12 mt-12': $vuetify.display.mdAndUp}"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
        v-if="isEdit">
        <BasePasswordStrength
          :password="form.password"
          @is-valid="isValid = $event" />
      </v-col>
    </v-row>
  </v-form>
</v-card>
<v-row class="mt-12">
  <v-col
    cols="12"
    class="text-right">
    <BaseButton
      icon="mdi-arrow-up"
      size="35px"
      @click="scrollToRow" />
  </v-col>
</v-row>
</template>
<script setup>
import Api from '@/api'
import { reactive, ref } from 'vue'
import ActionsButton from './actions-buttons'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BasePasswordStrength from '@/components/reusables/BasePasswordStrength.vue'
import { validateInput } from "@/utility/helpers"
import { SnackbarStore } from '@/stores/snackbar'
const { showSnackbar } = SnackbarStore()
const API = new Api()
const isValid = ref(false)
const isEdit = ref(false)
const form = reactive({
  errorMsg: '',
  valid: false,
  loading: false,
  currentPassword: {
    value: '',
    isPassword: false,
    required: true
  },
  password: {
    value: '',
    min: 8,
    isPassword: false,
    required: true
  },
  confirmPassword: {
    value: '',
    min: 8,
    isPassword: false,
    required: true
  }
})
const updatePassword = async () => {
  form.loading = true
  const { ok, error } = await API.call({
    private: true,
    method: 'put',
    endPoint: 'api/v1/auth/change-password',
    data: {
      password: form.currentPassword.value,
      newPassword: form.password.value,
      confirmPassword: form.confirmPassword.value
    }
  })
  form.loading = false
  if(!ok) {
    form.errorMsg = error.data.data.description
    setTimeout(() => { form.errorMsg = '' }, 3000)
    return
  }
  showSnackbar({ color: 'primary', msg: 'Password Updated. You have succesfully updated your password.' })
  isEdit.value = false
  resetPassword()
}
const cancelEdit = () => {
  isEdit.value = false
  resetPassword()
}
const showPassword = (key = '') => form[key].isPassword = !form[key].isPassword
const validateFormInput = (key = '') => {
  if(!isEdit.value) return
  validateInput(form, key)
}
const isPasswordMatch = (value, key1 = '', key2 = '') => {
  if(!isEdit.value) return
  const isInputLengthMeet = value.length >= form[key1].min && form[key2].value.length >= form[key2].min
  if(value !== form[key2].value && isInputLengthMeet) {
    form[key1].msg = 'New Password and Confirm Password do not match.'
    return
  }
  if(value === form[key2].value && isInputLengthMeet) {
    form[key2].msg = ''
    form[key1].msg = ''
  }
  validateInput(form, key1)
}
const resetPassword = () => {
  form.currentPassword = {
    value: '',
    isPassword: true,
    required: true
  }
  form.password = {
    value: '',
    isPassword: true,
    required: true
  }
  form.confirmPassword = {
    value: '',
    isPassword: true,
    required: true
  }
}
const scrollToRow = () => {
  const element = document.getElementById('profile')
  let position = element.getBoundingClientRect()
  window.scrollTo({
    top: position.top + window.scrollY - 160,
    left: 270,
    behavior: 'smooth'
  })
}
</script>
<style scoped>
.card {
  border-radius: 10px;
  margin-top: 25px;
}
</style>