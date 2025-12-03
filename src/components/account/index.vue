<template>
  <v-container
    class="pb-12"
    :fluid="$vuetify.display.mdAndDown">
    <AccountDetails id="profile"/>
    <Requirements />
    <Contracts />
    <ChangePassword />
  </v-container>
</template>
<script setup>
import AccountDetails from './profile.vue'
import Requirements from './requirements.vue'
import Contracts from './contracts.vue'
import ChangePassword from './change-password.vue'
</script>
