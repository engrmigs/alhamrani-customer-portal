<template>
  <!-- <div class="mb-6">
    <div class="size-15 w-700">Password Strength: {{ requirements.status }}</div>
    <v-progress-linear
      class="mt-1"
      bg-color="#7777"
      buffer-color="#0000"
      buffer-opacity="1"
      buffer-value="3"
      :color="requirements.color"
      height="8"
      :max="requirements.list.length"
      min="0"
      :model-value="requirements.count"
      rounded />
  </div> -->
  <v-row class="my-1">
    <v-col
      v-for="(item, index) in requirements.list"
      :key="index"
      :cols="cols"
      class="d-flex mt-n3">
      <BaseButton
        :color="item.isMeet ? 'success' : 'grey'"
        size="18px"
        icon>
        <v-icon
          size="12px"
          color="white">
          {{ item.isMeet ? 'mdi-check' : 'mdi-close' }}
        </v-icon>
      </BaseButton>
      <div class="size-14 w-300 ml-2">{{ item.title }}</div>
    </v-col>
  </v-row>

</template>
<script setup>
import { reactive, watch } from 'vue'
import BaseButton from './BaseButton.vue'
import { LanguagesStore } from '@/stores/language.js'
const props = defineProps({
  password: Object,
  cols: {
    type: [String, Number],
    default: 6
  }
})
const { language } = LanguagesStore()
const emit = defineEmits(['is-valid'])
const requirements = reactive({
  status: '',
  count: 0,
  color: '',
  list: [
    { title: language('Minimum of 8 characters'), type: 'min', isMeet: false },
    { title: language('One lowercase and One uppercase'), type: '(A-Za-z)', isMeet: false },
    { title: language('One Number and One special character'), type: 'sc-numbers', isMeet: false },
  ]
})
watch(() => props.password, (val) => {
  if(val.value) {
    setTimeout(() => {
      requirements.list.map(item => {
        item.isMeet = validateCharacter(item.type, val)
      })
      requirements.count = requirements.list.filter(item => item.isMeet).length
      const counter = requirements.count
      requirements.status = counter <= 1 && props.password
        ? 'Weak'
        : counter === 2
          ? 'Fair'
          : 'Strong'
      requirements.color = counter <= 1
        ? 'error'
        : counter === 2
          ? 'warning'
          : 'success'
      emit('is-valid', counter >= 3)
    }, 300)
  } else {
    requirements.status = ''
    requirements.count = 0
    requirements.color = ''
    requirements.list = [
      { title: language('Minimum of 8 characters'), type: 'min', isMeet: false },
      { title: language('One lowercase and One uppercase'), type: '(A-Za-z)', isMeet: false },
      { title: language('One Number and One special character'), type: 'sc-numbers', isMeet: false },
    ]
  }
}, { deep: true, immediate: true })

const validateCharacter = (type, item) => {
  switch (type) {
    case 'min':
      return item.value.length >= item.min
    case '(A-Za-z)':
      return /(?=.*[A-Za-z])/.test(item.value)
    case 'sc-numbers':
      return /[0-9-!@$#%^&*()_+|~=`{}\[\]:";'<>?,.\\/]/.test(item.value)
    default:
      break;
  }
}
// const validateCharacter = (type, item) => {
//   switch (type) {
//     case 'min':
//       return item.value.length >= item.min
//     case '(A-Z)':
//       return /(?=.*[A-Z])/.test(item.value)
//     case '(a-z)':
//       return /(?=.*[a-z])/.test(item.value)
//     case '(0-9)':
//       return /(?=.*[0-9])/.test(item.value)
//     case 'Special Character':
//       return /[-!@$#%^&*()_+|~=`{}\[\]:";'<>?,.\\/]/.test(item.value)
//     case 'identical characters':
//       return /^(([a-zA-Z0-9-!@$#%^&*()_+|~=`{}\[\]:";'<>?,.\\/])\2?(?!\2))+$/.test(item.value)
//     default:
//       break;
//   }
// }
</script>
