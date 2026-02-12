import { ElMessageBox, ElMessage } from 'element-plus'
import { getToken } from './auth'
import axios from 'axios'
import dayjs from 'dayjs'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { spuTaxTypeOptionsMapping } from '@/apis/goods/goods'
import isEmpty from 'lodash/isEmpty'

export const getYearAndMonthAndDate = (dateStr) => {
  if (!dateStr) return '-'

  return dayjs(dateStr).format('YYYY-MM-DD')
}

export const getDefaultTime = () => {
  const now = new Date()
  now.setHours(23, 59, 59, 0) // 设置时间为 23:59:59
  return now
}
export const outputDateAppendHSM = (dateString) => {
  if (!dateString || isEmpty(dateString)) return undefined
  // 匹配日期格式 YYYY-MM-DD
  const datePattern = /^\d{4}-\d{2}-\d{2}$/

  // 如果是日期格式没有时分秒，添加 "23:59:59"
  if (datePattern.test(dateString) && !/\d{2}:\d{2}:\d{2}/.test(dateString)) {
    return `${dateString} 23:59:59`
  }

  // 如果已经包含时分秒，返回原数据
  return dateString
}

export const outputDateAppendHSM00 = (dateString) => {
  if (!dateString || isEmpty(dateString)) return undefined
  // 匹配日期格式 YYYY-MM-DD
  const datePattern = /^\d{4}-\d{2}-\d{2}$/

  // 如果是日期格式没有时分秒，添加 "23:59:59"
  if (datePattern.test(dateString) && !/\d{2}:\d{2}:\d{2}/.test(dateString)) {
    return `${dateString} 00:00:00`
  }

  // 如果已经包含时分秒，返回原数据
  return dateString
}

export function getLeafIds(treeData, result = []) {
  treeData.forEach((node) => {
    if (node.children && node.children.length > 0) {
      getLeafIds(node.children, result)
    } else {
      result.push(node.menuId)
    }
  })
  return result
}

export const traverseTree = (tree, callback) => {
  return tree.map((node) => {
    const updatedNode = {
      ...node,
      ...callback(node),
      children: node.children ? traverseTree(node.children, callback) : []
    }
    return updatedNode
  })
}

export const traverseTreeMenu = (tree, callback) => {
  return tree.map(({ children, ...node }) => {
    const updatedNode = {
      ...node,
      ...callback(node),
      children: children && node.type === 0 ? traverseTreeMenu(children, callback) : []
    }
    return updatedNode
  })
}

export const handleTree = (data, id, parentId, children, rootId) => {
  id = id || 'id'
  parentId = parentId || 'parentId'
  children = children || 'children'
  rootId = rootId || 0

  const cloneData = JSON.parse(JSON.stringify(data))
  const treeData = cloneData.filter((father) => {
    let branchArr = cloneData.filter((child) => {
      return father[id] === child[parentId]
    })
    branchArr.length > 0 ? (father.children = branchArr) : ''
    return father[parentId] === rootId
  })
  return treeData != '' ? treeData : data
}

export const onCommonExport = ({
  queryParams,
  url,
  confirmTitle,
  downloadTitle,
  onSuccess,
  isXlsx = false
}) => {
  let fetchData = () => {
    axios({
      method: 'post',
      url: VITE_APP_BASE_API + url,
      data: queryParams,
      responseType: 'blob',
      headers: {
        adminlogintoken: getToken()
      }
    }).then(async (res) => {
      console.log('>>>> 导出 res', res)

      const contentType = res.headers['content-type']
      if (res?.data instanceof Blob && contentType?.includes('application/json')) {
        const text = await res.data.text()

        const errMsg = JSON.parse(text).msg
        ElMessage.error({ message: errMsg })

        onSuccess && onSuccess()
        return
      }
      const contentDisposition = res.headers['Content-Disposition']

      let filename = `${downloadTitle}-${dayjs(new Date()).format('YYYY年MM月DD日HH时mm分ss秒')}.${isXlsx ? 'xlsx' : 'xls'}`
      console.log('>>> contentDisposition', contentDisposition)
      if (contentDisposition) {
        const matches = contentDisposition.match(/filename=([^;]+)/)
        console.log('>>> matches', matches)
        if (matches && matches[1]) {
          filename = decodeURIComponent(matches[1])
        }
      }
      const blob = new Blob([res.data])
      const downloadUrl = window.URL.createObjectURL(blob)

      console.log('>>>> downloadUrl', downloadUrl)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = downloadUrl
      a.download = filename
      a.click()
      URL.revokeObjectURL(a.href)
      onSuccess && onSuccess()
    })
  }
  if (confirmTitle) {
    ElMessageBox.confirm(confirmTitle, '', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(function () {
        fetchData()
      })
      .catch(() => {
        onSuccess && onSuccess()
      })
  } else {
    fetchData()
  }
}

export const coverNumber = (num, length) => {
  for (var len = (num + '').length; len < length; len = num.length) {
    num = '0' + num
  }
  return num
}

export const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

const str = 'YYYY-MM-DD HH:mm:ss'
export const getOrderYearTimeObj = () => {
  // 获取当前日期的开始时间（00:00:00）
  const start = dayjs().subtract(1, 'year').startOf('day').format(str)

  // 获取当前日期的结束时间（23:59:59）
  const end = dayjs().endOf('day').format(str)

  return {
    start,
    end,
    range: [start, end]
  }
}

export const getOrderMonthTimeObj = () => {
  const start = dayjs().subtract(1, 'month').startOf('month').format(str)
  const end = dayjs().subtract(1, 'month').endOf('month').format(str)
  return {
    start,
    end,
    range: [start, end]
  }
}

export const getOrderWeekTimeObj = () => {
  const start = dayjs().subtract(7, 'days').startOf('day').format(str)
  const end = dayjs().format(str)
  return {
    start,
    end,
    range: [start, end]
  }
}

export const getOrderCurrentMonthTimeObj = () => {
  const start = dayjs().startOf('month').format(str)
  const end = dayjs().format(str)
  return {
    start,
    end,
    range: [start, end]
  }
}

export const showMessage = (title, result = {}) => {
  let message = []
  if (result.total >= 0) {
    message.push(`${title}总数量：${result.total}`)
  }
  if (result.failCount >= 0) {
    message.push(`失败条数：${result.failCount}`)
  }
  if (result.successCount >= 0) {
    message.push(`成功条数：${result.successCount}`)
  }
  ElMessageBox.alert(message.length > 0 ? message.join('；') : `${title}成功`, `${title}结果`, {
    confirmButtonText: '确定'
  })
}

export const calcGoodsPrice = (value, spuTaxTypeValue, spuTaxType) => {


  // 获取税率类型
  let _spuTaxType = spuTaxTypeValue ? spuTaxTypeOptionsMapping.get(spuTaxTypeValue).spuTaxType :  spuTaxType 

  console.log(">>> _spuTaxType",spuTaxTypeValue && spuTaxTypeOptionsMapping.get(spuTaxTypeValue).spuTaxType)
  // 先将所有涉及的小数放大为整数
  // 将 value 扩大 100 倍，1.13 扩大为 113
  const valueInCents = value * 100
  const taxMultiplier = 113 // 1.13 * 100
  const taxRate = (100 + _spuTaxType) * 100

  // 进行计算
  const result = (valueInCents * taxMultiplier) / taxRate

  // 通过 parseFloat 来确保结果精确到小数点后两位
  return parseFloat(result.toFixed(2))
}

export const generateUniqueId = () => {
  // 使用当前时间戳和随机数生成uniqueid
  return 'id' + Date.now() + Math.random().toString(36).substr(2, 9)
}
export const convertToHttps = (url) => {
  // 使用正则表达式匹配 http:// 或 HTTP:// 开头，并全局替换（防止多次替换）
  return url.replace(/^(http:\/\/)/i, 'https://')
}
export const getWeekDates = () => {
  const dates = []
  const currentDate = new Date()

  for (let i = 0; i < 7; i++) {
    const year = currentDate.getFullYear()
    const month = String(currentDate.getMonth() + 1).padStart(2, '0') // 月份从0开始需+1
    const day = String(currentDate.getDate()).padStart(2, '0')
    dates.push(`${year}-${month}-${day}`)
    currentDate.setDate(currentDate.getDate() + 1) // 递增日期
  }

  return dates
}

export const base64ToFile = (dataurl, filename) => {
  const arr = dataurl.split(',')
  const mime = arr[0].match(/:(.*?);/)[1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new File([u8arr], filename, { type: mime })
}
export const dataURLtoBlob = (dataurl) => {
  const arr = dataurl.split(',')
  const mime = arr[0].match(/:(.*?);/)[1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new Blob([u8arr], { type: mime })
}

export const convertBytes = (bytes) => {
  return (bytes / 1024 / 1024).toFixed(2)
}
