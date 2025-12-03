<template>
<v-container class="mt-4">
  <div class="size-16 w-700">{{ $lang('Merchant Information') }}</div>
  <v-row>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6">
      <KeyValue
        :loading="loading"
        class="mt-3"
        :label="$lang('Merchant Name')"
        :value="data?.businessName"/>
      <KeyValue
        :loading="loading"
        class="mt-3"
        :label="$lang('Email Address')"
        :value="data?.email"/>
      <KeyValue
        v-if="data?.businessType === 'freelance'"
        :loading="loading"
        class="mt-3"
        :label="$lang('Freelance ID')"
        :value="data?.freelanceId"/>
      <KeyValue
        v-if="data?.businessType === 'business'"
        :loading="loading"
        class="mt-3"
        :label="$lang('Commercial Registration Number')"
        :value="data?.crNumber || '--'"/>
      <KeyValue
        :loading="loading"
        class="mt-3"
        :label="$lang('Nature of Business')"
        :value="data?.businessStyle"/>
      <KeyValue
        :loading="loading"
        class="mt-3"
        :label="$lang('National ID')"
        :value="data?.nationalId"/>
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6">
      <KeyValue
        :loading="loading"
        class="mt-2"
        :label="$lang('Contact Number')"
        :value="account.profile?.mobile || '--'"/>
      <KeyValue
        :loading="loading"
        class="mt-3"
        :label="$lang('Business Name (English)')"
        :value="data?.businessName"/> 
      <KeyValue
        :loading="loading"
        class="mt-3"
        :label="$lang('Business Name (Arabic)')"
        :value="data?.businessNameTranslation?.sa"/> 
      <KeyValue
        :loading="loading"
        class="mt-3"
        label="IBAN"
        :value="data?.iban"/> 
    </v-col>
  </v-row>
  <v-divider
    class="mt-8"
    color="#7777"/>
</v-container>
</template>
<script setup>
import KeyValue from "./key-value.vue"
import { AccountStore } from '@/stores/account'
const { account } = AccountStore()
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  loading: Boolean
})
</script>