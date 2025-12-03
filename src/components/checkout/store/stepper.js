import { defineStore } from 'pinia'
import { computed, reactive } from 'vue'
export const formStepper = defineStore('form-stepper-store', () => {
  const stepper = reactive({
    current: 1,
    list: [
      { id: 1, name: 'Account Information', check: false, status: 'current' },
      { id: 2, name: 'Shipping Information', check: false, status: '' },
      { id: 3, name: 'Requirements List', check: false, status: '' },
      { id: 4, name: 'Review and Pay', check: false, status: '' }
    ]
  })
  const success = reactive({
    show: false,
    trackingNumber: ''
  })
  const next = (id = '') => {
    scrollUp()
    const activeStatusList = stepper.list.filter(item => item.status)
    const lastActiveId = activeStatusList[activeStatusList.length-1].id + 1
    if(id > lastActiveId) return
    stepper.current = id
    stepper.list.map(item => {
      if(id === item.id) item.status = 'current'
      if(item.id < id) item.status = 'done'
    })
  }
  const stepTo = (id = '') => {
    scrollUp()
    const activeStatusList = stepper.list.filter(item => item.status)
    const lastActiveId = activeStatusList[activeStatusList.length-1].id + 1
    if(id > lastActiveId) return
    stepper.current = id
  }
  const previous = () => {
    scrollUp()
    if(stepper.current <= 1) return
    stepper.current--
  }
  const isStepDone = computed(() => {
    const stepItem = stepper.list.find(item => item.id === stepper.current)
    return stepItem.check
  })
  const resetStepper = () => {
    scrollUp()
    stepper.current = 1
    stepper.list = [
      { id: 1, name: 'Account Information', check: false, status: 'current' },
      { id: 2, name: 'Shipping Information', check: false, status: '' },
      { id: 3, name: 'Requirements List', check: false, status: '' },
      { id: 4, name: 'Review and Pay', check: false, status: '' }
    ]
  }
  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
  }
  return {
    stepper,
    success,
    isStepDone,
    next,
    previous,
    resetStepper,
    stepTo,
    scrollUp
  }
}, { persist: false })
