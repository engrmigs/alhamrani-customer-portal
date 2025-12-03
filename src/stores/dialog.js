import { defineStore } from 'pinia'
import { reactive, watch } from 'vue'
export const DialogStore = defineStore('dialog-store', () => {
  const modal = reactive({
    show: false,
    title: '',
    type: 'primary',
    content: '',
    width: '500',
    loading: false,
  })
  const pageLoading = reactive({
    show: false,
    message: ''
  })
  const currenEvent = reactive({
    event: '',
    confirm: false
  })
  const setActionBtns = (type = 'primary') => {
    return [
      {
        label: 'No',
        variant: 'text',
        event: 'cancel',
        type: 'default',
      },
      {
        label: 'Yes',
        variant: 'flat',
        class: '',
        event: 'submit',
        type: type,
      }
    ]
  }
  const setModalConfirm = async (args = modal) => {
    modal.show = true
    modal.type = args.type || modal.type
    modal.title = args.title
    modal.content = args.content
    modal.actions = args.actions ? args.actions : setActionBtns(args.type)
    const confirm = new Promise((resolve, reject) => {
      watch(() => currenEvent, (val) => {
        if(val.event === 'cancel') {
          resolve(false)
          closeDialog()
        } else resolve(true)
      }, { deep: true })
    })
    try { return await confirm } 
    catch(err) { return err }
  }
  const showModal = () => modal.show = true
  const modalLoading = (args = false) => {
    modal.loading = args
    if(!args) closeDialog()
  }
  const closeDialog = () => {
    modal.show = false
    modal.title = ''
    modal.content = ''
    currenEvent.confirm = false
    currenEvent.event = 'cancel'
  }
  const setActions = (args) => {
    currenEvent.event = args.event
    currenEvent.confirm = true
  }
  return {
    modal,
    pageLoading,
    setModalConfirm,
    showModal,
    closeDialog,
    setActions,
    modalLoading
  }
})
