import get from 'lodash/get'
import set from 'lodash/set'
import { ref } from 'vue'
import { ElLoading } from 'element-plus'
import isEmpty from 'lodash/isEmpty'
const useCommonMixins = () => {
  const loading = ref()
  const numberCodeFn = function ({ data, name }) {
    try {
      const originvalue = get(data, name)
      // console.log('>> originvalue', data)
      if (!originvalue && originvalue !== '0') return

      let formatOriginValue = originvalue.toString().replace(/[^\d]/g, '')

      set(data, name, formatOriginValue)
    } catch (err) {
      console.log('numberFn >>>>', err)
    }
  }

  const numberFn = function ({ data, name, isMinus, isInt, min, max }) {
    try {
      const originvalue = get(data, name)
      if (!originvalue && originvalue !== '0') return

      let formatOriginValue =
        originvalue
          .toString()
          .replace(/[^\-\d.]/g, '') //只能输入   数字 小数点 -
          .replace(/\-{2,}/g, '-') // 只能出现一次-
          .replace(/^0+(\d)/, '$1') //如果第一位是 0 就替换成后面的数字
          .replace(/^\./, '0.')
          .replace(/\-/g, '') //如果第一位是 . 就 替换成  0.
          .match(/^[\d\-]*(\.?\d{0,2})/g)[0] || undefined //开头只能允许数字或者 -

      if (isInt && formatOriginValue) {
        if (max && formatOriginValue > max) {
          formatOriginValue = max
        }
        if (min && formatOriginValue < min) {
          formatOriginValue = min
        }
        set(data, name, parseInt(formatOriginValue))
        return
      }

      if (isMinus && originvalue.charAt(0) === '-') {
        set(data, name, '-' + formatOriginValue)
        return
      }

      if (formatOriginValue === '0.00') {
        formatOriginValue = 0.01
      }

      console.log('>> originvalue', formatOriginValue, typeof formatOriginValue)
      set(data, name, formatOriginValue)
    } catch (err) {
      console.log('numberFn >>>>', err)
    }
  }
  const validatorPhone = function (rule, value, callback) {
    if (rule.required === true && isEmpty(value)) {
      callback(new Error('手机号不能为空'))
    } else if (value && !/^1\d{10}$/.test(value)) {
      callback(new Error('手机号格式错误'))
    } else {
      callback()
    }
  }
  const validateMinValue = function (rule, value, callback, name, data) {
    const num = Number(value)
    const maxValue = 'max' + name

    if (num < 0 || (!!num && num > data[maxValue])) {
      callback(new Error('请输入小于最大值的数字'))
    } else {
      callback()
    }
  }
  const validateMaxValue = function (rule, value, callback, name, data) {
    const num = Number(value)
    const minValue = 'min' + name

    if (!!num && num < data[minValue]) {
      callback(new Error('请输入大于最小值的数字'))
    } else {
      callback()
    }
  }

  const validateIs0 = (rule, value, callback) => {
    if (value <= 0) {
      callback(new Error(rule.message))
    } else {
      callback()
    }
  }

  const validateEmpty = (rule, value, callback) => {
    if (!value) {
      callback(new Error(rule.message))
    } else {
      callback()
    }
  }
  const validateImage = (rule, value, callback) => {
    if (Array.isArray(value) && value.length === 0) {
      callback(new Error(rule.message))
    } else if (typeof value === 'string' && !value) {
      callback(new Error(rule.message))
    } else {
      callback()
    }
  }
  const validateIsEmptyArray = (rule, value, callback) => {
    if (!value) {
      callback(new Error(rule.message))
    } else {
      callback()
    }
  }
  const validatorLongitude = (rule, value, callback) => {
    const regexLongitude = /^-?((1?[0-7]?\d(\.\d{1,10})?)|([0-9]?\d(\.\d{1,10})?))$/

    if (!regexLongitude.test(value)) {
      callback(new Error('请输入有效的经度'))
    } else {
      callback()
    }
  }

  const validatorLatitude = (rule, value, callback) => {
    const regexLatitude = /^-?(([0-8]?\d(\.\d{1,10})?)|(90(\.0{1,10})?))$/
    if (!regexLatitude.test(value)) {
      callback(new Error('请输入有效的维度'))
    } else {
      callback()
    }
  }

  const validateIsEmpty = (rule, value, callback) => {
    if (![0, 1].includes(value)) {
      callback(new Error('请选择'))
    } else {
      callback()
    }
  }

  const showLoading = () => {
    // 显示loading
    loading.value = ElLoading.service({
      lock: true,
      text: '加载中...',
      background: 'rgba(0, 0, 0, 0.7)'
    })
  }

  const closeLoading = () => {
    loading.value?.close()
  }
  const showEmptyTable = (row, column, cellValue) => {
    if (!cellValue && cellValue !== 0) {
      return '-'
    }
    return cellValue
  }
  return {
    showLoading,
    closeLoading,
    numberFn,
    validateImage,
    validateEmpty,
    validateMinValue,
    validateMaxValue,
    validatorPhone,
    numberCodeFn,
    validateIs0,
    validateIsEmptyArray,
    validateIsEmpty,
    showEmptyTable,
    validatorLatitude,
    validatorLongitude
  }
}

export default useCommonMixins
