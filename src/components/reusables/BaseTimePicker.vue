<template>
  <TextField
    v-model="time"
    clearable
    append-inner-icon="mdi-calendar"
    @click:clear="setTime()">
    <v-menu
      v-model="showTimePicker"
      :close-on-content-click="false"
      activator="parent"
      transition="scale-transition">
      <v-time-picker
        v-if="showTimePicker"
        v-model="time"
        full-width
        scrollable
        color="primary"
        format="24hr"
        @update:model-value="setTime"/>
    </v-menu>
  </TextField>
</template>
<script>
import { VTimePicker } from 'vuetify/labs/VTimePicker'
import TextField from '@/components/modules/promotions/components/TextField.vue'
export default {
  components: {
    TextField,
    VTimePicker
  },
  props: {
    modelValue: {
      type: [Object, String],
      default: ''
    }
  },
  data () {
    return {
      showTimePicker: false
    }
  },
  computed: {
    time () { 
      return this.modelValue
    }
  },
  methods: {
    setTime (args) {
      this.$emit('update:model-value', !args ? '' : args)
      this.showTimePicker = false
    }
  }
}
</script>