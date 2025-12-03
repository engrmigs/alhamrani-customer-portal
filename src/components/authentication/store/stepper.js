import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
export const formStepperSignUp = defineStore('form-stepper-sign-up-store', () => {
  const router = useRouter()
  const stepper = reactive({
    current: 1,
    list: [
      { id: 1, name: 'Sign Up', route: '/sign-up', status: 'current' },
      { id: 2, name: 'Create Password', route: '/set-password', status: '' },
      { id: 3, name: 'Business Type', route: '/business-type', status: '' },
      { id: 4, name: 'Industry Type', route: '/industry-type', status: '' },
    ]
  })
  const next = (id = '') => {
    const activeStatusList = stepper.list.filter(item => item.status)
    const lastActiveId = activeStatusList[activeStatusList.length-1].id + 1
    if(id > lastActiveId) return
    stepper.current = id
    stepper.list.map(item => {
      if(id === item.id) item.status = 'current'
      if(item.id < id) item.status = 'done'
    })
  }
  const stepTo = (args) => {
    stepper.current = args.id
    router.push(args.route)
  }
  const previous = () => {
    if(stepper.current <= 1) return
    stepper.current--
  }
  const resetStepper = () => {
    stepper.current = 1
    stepper.list = [
      { id: 1, name: 'Sign Up', route: '/sign-up', status: 'current' },
      { id: 2, name: 'Create Password', route: '/set-password', status: '' },
      { id: 3, name: 'Business Type', route: '/business-type', status: '' },
      { id: 4, name: 'Industry Type', route: '/industry-type', status: '' },
    ]
  }
  return {
    stepper,
    next,
    previous,
    resetStepper,
    stepTo,
  }
}, { persist: false })
