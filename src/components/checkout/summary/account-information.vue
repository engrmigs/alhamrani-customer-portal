<template>
  <v-row>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="size-16 w-700 mt-3">{{ $lang('Review and Pay') }}</div>
      <div class="summary-divider mt-6" />
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="d-flex justify-space-between">
        <div class="size-16 w-700">{{ $lang('Account Information') }}</div>
        <BaseButton
          class="pointer mt-n2"
          variant="text"
          color="default"
          @click="next(1)">
          <template #default>
            <img src="/order-form/edit.svg" />
          </template>
        </BaseButton>
      </div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <BaseInput
        :label="$lang('First Name')"
        variant="outlined"
        readonly
        v-model="form.firstName.value">
        <template #prepend>
          <img src="/order-form/user.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <BaseInput
        :label="$lang('Last Name')"
        variant="outlined"
        readonly
        v-model="form.lastName.value">
        <template #prepend>
          <img src="/order-form/user.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2"
      v-if="account.accountType === 'business'">
      <BaseInput
        :label="$lang('Commercial Registration Number')"
        variant="outlined"
        readonly
        v-model="form.crNumber.value">
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2"
      v-if="account.accountType === 'freelance'">
      <BaseInput
        :label="$lang('Freelance ID')"
        variant="outlined"
        readonly
        v-model="form.freelanceId.value">
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        :label="$lang('Business Name (Arabic)')"
        variant="outlined"
        readonly
        v-model="form.arabicName.value">
        <template #prepend>
          <img src="/order-form/user.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        :label="$lang('Business Name (English)')"
        variant="outlined"
        readonly
        v-model="form.businessName.value">
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        :label="$lang('Industry')"
        variant="outlined"
        readonly
        v-model="form.industry.value">
        <template #prepend>
          <img src="/order-form/industry.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        :label="$lang('Email Address')"
        variant="outlined"
        v-model="form.email.value"
        readonly>
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        :label="$lang('Contact Number')"
        v-model="form.mobile.value"
        variant="outlined"
        readonly>
        <template #prepend>
          <img src="/order-form/mobile.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        :label="$lang('National ID')"
        variant="outlined"
        readonly
        v-model="form.nationalId.value">
        <template #prepend>
          <img src="/order-form/passport.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        label=" IBAN"
        variant="outlined"
        readonly
        v-model="form.iban.value">
        <template #prepend>
          <img src="/order-form/iban.svg" />
        </template>
      </BaseInput>
    </v-col>
  </v-row>
</template>
<script setup>
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import { formStepper } from '../store/stepper.js'
import { AccountStore } from '@/stores/account'
import { AccountProfile } from "@/components/account/store/profile"
const { form } = AccountProfile()
const { next } = formStepper()
const { account } = AccountStore()
</script>
