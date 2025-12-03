import axios from 'axios'
import moment from 'moment'
import dayjs from "dayjs"
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import { DialogStore } from '@/stores/dialog.js'
const { setModalConfirm, closeDialog } = DialogStore()
/**
 * Will validate the input according to the requirements
 * @param { Object } form
 * @param { String } key input key
 * @returns { String } error message that shows in the input
 * List of requirements that can be validated in the form inputs
 @param { * } value
 @param { Boolean } required
 @param { Boolean } mobile
 @param { Boolean } email
 @param { Integer } max
 @param { Integer } min
 @param { String } mobileMsg
 @param { String } emailMsg
 @param { String } emptyMsg
 @param { String } maxMsg
 */
export const validateInput = (form, key = 'is-form-valid') => {
  let isFormValid =  true
  Object.keys(form).map(index => {
    const item = form[index]
    if (key === 'is-form-valid' && checkRequirements(item)) isFormValid = false
    if (item && index === key) Object.assign(item, { msg: checkRequirements(item) })
  })
  if(key === 'is-form-valid') return isFormValid
}
const checkRequirements = ({...item}) => {
  const value = item.value || ''
  const required = item.required || false
  const min = item.min || 0
  const max = item.max || 0
  const email = item.email || false
  const mobile = item.mobile || false
  const isObject = item.value?.constructor === Object
  const isArray = item.value?.constructor === Array
  const emailRegEx = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
  const requiredMsg = 'This field is required.'
  let errorMsg = ''
  if (!value && required)
    errorMsg = requiredMsg
  else if (isObject && required && !value.id)
    errorMsg = requiredMsg
  else if (isArray && required && !value.length)
    errorMsg = requiredMsg
  else if (value && min && value.length < min && !mobile)
    errorMsg = item.minMsg || `Must be at least ${min} characters long.`
  else if (value && max && value.length > max && !mobile)
    errorMsg = item.maxMsg || `Maximum of ${max} characters allowed have been reached.` 
  else if (value && email && !emailRegEx.test(value))
    errorMsg = item.emailMsg || 'The supplied email address is not valid.'
  else if (value && mobile && value.length < min || value && mobile && value.length > max)
    errorMsg = item.mobileMsg || 'Mobile number is invalid.' 
  else if (value && mobile && parseInt(value.charAt(0)) != 9)
    errorMsg = item.mobileMsg || 'Mobile number is invalid.'
  else if(item.nationalAddress && value && !/^[A-Za-z]{4}\d{4}$/.test(value)) {
    errorMsg = item.requiredMsg || 'Starts with 4 letters followed by 4 numbers (e.g. ABCD1234)'
  }
  return errorMsg
}
export const formatInputValue = (e, maxDigit = 6, maxDicimal = 2) => {
  const cursorPosition = e.target.selectionStart
  let inputVal = e.target.value.replace(/,/g, "")
  let [integer, decimal] = inputVal.split(".")
  if (integer.length > maxDigit) {
    integer = integer.substring(0, maxDigit)
  }
  if (decimal && decimal.length > maxDicimal) {
    decimal = decimal.substring(0, maxDicimal)
  }
  integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  const formattedValue = integer + (decimal !== undefined ? `.${decimal}` : "")
  e.target.value = formattedValue
  let cursorAdjuster =
    (integer.length > maxDigit - 1 && !["deleteContentBackward"].includes(e.inputType)) ||
    e.inputType == "deleteContentForward" ||
    (integer.length == maxDicimal + 1 && "deleteContentBackward" == e.inputType)
      ? 1
      : 0;
  const newPosition = cursorPosition + (["deleteContentBackward"].includes(e.inputType)
      ? 0
      : formattedValue.length - inputVal.length) - cursorAdjuster;
  e.target.setSelectionRange(newPosition, newPosition)
  e.target.dispatchEvent(new Event("input"))
}
export const preventInvalidCharacters = (e, maxDigit = 6) => {
  const currentValue = e.target.value.replace(/,/g, "")
  const isTextSelected = e.target.selectionStart !== e.target.selectionEnd
  if (e.ctrlKey || e.metaKey) return
  const keboardKeys = [ "Backspace", "Spacebar", "Delete", "ArrowLeft", "ArrowRight", "Tab"]
  if (keboardKeys.includes(e.key) || (e.key === "." && isTextSelected)) return
  if (!/^\d$/.test(e.key) && e.key !== ".") {
    e.preventDefault()
    return
  }
  const [integerPart] = currentValue.split(".");
  if (!currentValue.includes(".") && integerPart.length >= maxDigit && /^\d$/.test(e.key) && !isTextSelected) {
    e.preventDefault()
    return
  }
  if (e.key === "." && currentValue.includes(".") && !isTextSelected) {
    e.preventDefault();
    return
  }
}
export const isEmailValid = (val) => /^([a-zA-Z0-9](.[a-zA-Z0-9._-]*[a-zA-Z0-9]))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(val)
export const convertUrlToFile = async (url, fileName) => {
  const blob = await axios.get(url, { responseType: 'blob' })
  return new File([blob], fileName, { type: blob.type })
}
export const customDate = (date, operator = 'add', number = 1, type = 'd') => {
  if (operator == 'add') return moment(date).add(number, type)
  else return moment(date).subtract(number, type).format('YYYY-MM-DDTHH:mm:ss') + 'Z'
}
export const productPriceRange = (variants = []) => {
  if(!variants.length) return
  if(variants?.length === 1) {
    return currency(variants[0].price, 'SAR')
  }
  if(variants?.length > 1) {
    const variantsPrices = variants
      .sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
      .map(item => item.price)
    const priceLen = variantsPrices.length - 1
    if(variantsPrices[0] === variantsPrices[priceLen]) return currency(variantsPrices[0])
    return `${currency(variantsPrices[priceLen])}-${currency(variantsPrices[0])}`
  }
}
export const currency = (amount, currency = 'PHP') => {
  var formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  })
  if(currency === 'SAR') {
    const value = formatter.format(amount).trim()
    return `
      <div class="d-flex">
        <div>
          <img width='15px' class='sar' src='/icons/sar.svg' />
        </div>
        <div>${value.replace("SAR", "").replace(/\.00$/, '')}</div>
      </div>
    `
    // return value.replace("SAR", "<img width='10' class='sar' src='/icons/sar.svg' />")
  }
  return formatter.format(amount).replace(/\.00$/, '')
}
/**
 * Will convert table header into camel case
 * Will use as a key in the data Object
 * @param {*} str 
 * @returns { String }
 */
export const toCamelCase = (str) => {
  return str.toLowerCase().replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
    return !index ? word.toLowerCase() : word.toUpperCase()
  }).replace(/\s+/g, '')
}
/**
 * Will get the color of status
 * Status can be added
 * @param {*} status 
 * @returns { String }
 */
export const storefrontStatusLabel = (status) => {
  status = status.toLowerCase()
  switch (status) {
    case 'order_complete':
      return 'Order Complete'
    case 'payment_received':
      return 'Payment Received'
    case 'order_placed':
      return 'Order Placed'
    case 'pending_kyc':
      return 'Ongoing KYC'
    case 'verified':
      return 'Verified'
    case 'order_placed_cod_payment':
      return 'Order Placed (COD Payment)'
    case 'cancelled_seller':
      return 'Order Cancelled by Seller'
    case 'processing':
      return 'Order Processing'
    case 'upload_documents':
      return 'Upload Documents'
    case 'ongoing_validation':
      return 'Ongoing Validation'
    case 'processed':
      return 'Processed'
    case 'order_shipped':
      return 'Order Shipped'
    case 'order_delivered':
      return 'Order Delivered'
    case 'shipped':
      return 'Order in Transit'
    case 'shipped_with_refund':
      return 'Order in Transit'
    case 'delivered_confirm_receipt':
      return 'Order Delivered (Confirm Receipt)'
    case 'order_placed_online_payment':
      return 'Order Placed (Online Payment)'
    case 'order_recieved':
      return 'Order Received'
    case 'cancelled_customer':
      return 'Order Cancelled'
    case 'processing_with_refund':
      return 'Order Processing'
    case 'order_placed_awaiting_payment':
      return 'Order Placed (Awaiting Payment)'
    case 'delivered_confirm_receipt_with_refund':
      return 'Order Delivered (Confirm Receipt)'
    case 'order_received':
      return 'Order Received'
    case 'order_placed_pis_payment':
      return 'Order Placed (Payment in Store)'
    default:
      return ''
  }
}
export const storefrontStatusColor = (status) => {
  status = status.toLowerCase()
  switch (status) {
    case 'order_complete':
      return 'success'
    case 'payment_received':
      return 'success'
    case 'order_placed':
      return 'purple'
    case 'pending_kyc':
      return 'red'
    case 'verified':
      return 'indigo'
    case 'order_prepared':
      return 'yellow'
    case 'order_placed_cod_payment':
      return 'info'
    case 'cancelled_seller':
      return 'grey'
    case 'processing':
      return '#4479dc'
    case 'upload_documents':
      return 'warning'
    case 'ongoing_validation':
      return 'indigo'
    case 'processed':
      return 'indigo'
    case 'order_shipped':
      return '#efc532'
    case 'shipped_with_refund':
      return '#3AB6DE'
    case 'order_delivered':
      return '#009688'
    case 'delivered_confirm_receipt':
      return '#b37210'
    case 'order_placed_online_payment':
      return '#1870d6'
    case 'order_recieved':
      return '#F66320'
    case 'cancelled_customer':
      return 'error'
    case 'processing_with_refund':
      return '#0bb3a4'
    case 'order_placed_awaiting_payment':
      return '#ff9800'
    case 'delivered_confirm_receipt_with_refund':
      return '#F28A32'
    case 'order_received':
      return '#5fa563'
    case 'order_placed_pis_payment':
      return '#7f5afa'
    default:
      return 'red'
  }
}
export const downloadFileUrl = async (url = '', fileName = '', message = {}) => {
  try {
    const response = await fetch(url)
    const blob = await response.blob()
    const newBlob = new Blob([blob], { type: "application/pdf" })
    const downloadUrl = URL.createObjectURL(newBlob)
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = fileName
    document.body.appendChild(link)
    link._target = 'blank'
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(downloadUrl)
    if(message?.title) {
      setTimeout(async () => {
        await setModalConfirm({
          ...message,
          actions: [
            {
              label: 'Ok',
              variant: 'flat',
              event: 'cancel',
              type: 'dark-blue',
            }
          ]
        })
      }, 500)
      setTimeout(() => closeDialog(), 3500)
    }
    return true
  } catch (error) {
    console.error('Error downloading the file', error)
    return false
  }
}
export const base64ToFile = async (file, fileName) => {
  return new File([Uint8Array.from(atob(file), (m) => m.codePointAt(0))], fileName, { type: "image/png" })
}
export const formatDate = (date, format = 'MMMM DD, YYYY') => {
  if(!date) return '--'
  dayjs.extend(utc)
  dayjs.extend(timezone)
  const timeZone = dayjs.tz.guess()
  return dayjs.utc(Date.parse(date)).tz(timeZone).format(format)
}
export const convertUrlToBase64 = (url) => {
  const base64 = new Promise((resolve, reject) => {
    const request = new XMLHttpRequest()
    request.open('GET', url, true)
    request.responseType = 'blob'
    request.onload = () => {
      const reader = new FileReader()
      reader.readAsDataURL(request.response)
      reader.onload = (e) => resolve(e.target.result)
    }
    request.onerror = reject
    request.send()
  })
  return base64
}