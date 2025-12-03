<template>
  <TextField
    v-model="date"
    clearable
    append-inner-icon="mdi-calendar"
    @click:clear="setDate()">
    <v-menu
      v-model="showDate"
      :close-on-content-click="false"
      activator="parent"
      transition="scale-transition">
      <v-date-picker
        ref="picker"
        color="primary"
        v-model="datePicker"
        :min="minDate"
        :max="maxDate"
        show-adjacent-months
        @update:model-value="setDate" />
    </v-menu>
  </TextField>
</template>
<script>
import TextField from '@/components/modules/promotions/components/TextField.vue'
import { formatDate } from '@/utility/static'
export default {
  components: { TextField },
  props: {
    modelValue: {
      type: [Object, String],
      default: ''
    },
    format: {
      type: String,
      default: 'MMMM DD, YYYY'
    },
    minDate: {
      type: String,
      default: ''
    },
    maxDate: {
      type: String,
      default: ''
    },
  },
  data () {
    return {
      showDate: false,
      datePicker: null
    }
  },
  computed: {
    date () { 
      return this.modelValue
    }
  },
  methods: {
    setDate (args = '') {
      const dateValue = args ? formatDate(args, this.format) : ''
      this.$emit('update:model-value', dateValue)
      this.showDate = false
    }
  }
}
</script>