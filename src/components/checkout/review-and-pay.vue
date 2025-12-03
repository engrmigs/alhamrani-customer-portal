<template>
<div
  data-aos="fade-up"
  data-aos-duration="1500"
  data-aos-once="true">
  <AccountInformation />
  <ShippingInformation />
  <Requirements />
  <PaymentMethod />
</div>
</template>
<script setup>
import AccountInformation from './summary/account-information.vue'
import ShippingInformation from './summary/shipping-information.vue'
import Requirements from './summary/requirements.vue'
import PaymentMethod from './summary/payment-method.vue'
</script>