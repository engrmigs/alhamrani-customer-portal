<template>
<v-card
  v-bind="$attrs"
  elevation="4">
  <v-card-item class="card-content">
    <slot />
  </v-card-item>
</v-card>
</template>
<style scoped>
.card-content {
  background-color: #ffff;
  border-radius: 17px;
}
</style>