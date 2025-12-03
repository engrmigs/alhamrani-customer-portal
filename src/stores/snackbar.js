import { defineStore } from 'pinia'
import { reactive } from "vue"
export const SnackbarStore = defineStore('snackbar-store', () => {
  const snackbar = reactive({
    show: false,
    msg: '',
    position: 'top right',
    color: ''
  })
  const showSnackbar = (args) => setSnackbar(args)
  const closeSnackbar = () => setSnackbar({ show: false})
  const setSnackbar = (args) => {
    snackbar.show = args.show || true
    snackbar.msg = args.msg || ''
    snackbar.position = args.position || 'top right'
    snackbar.color = args.color || 'success'
  }
  return {
    snackbar,
    showSnackbar,
    closeSnackbar
  }
})
