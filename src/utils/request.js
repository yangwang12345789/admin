import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getToken, removeToken } from '@/utils/auth'
import router from '@/router/index'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import useAuthStore from '@/stores/useAuthStore'

axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8'

const env = import.meta.env
// create an axios instance
const service = axios.create({
  baseURL: VITE_APP_BASE_API, // url = base url + request url
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 300000 // request timeout
})
const fileUrl = [
  `/admin/sysSms/batchSms`,
  `/sms/send/batch/import`,
  `/admin/offlineBusiness/deliveryOrder/importOrderSendCheckSendNoNum`,
  `/admin/offlineBusiness/deliveryOrder/importSend`,
  `/admin/order/import/sendCheckSendNoNum`,
  `/admin/order/import/send`,
  `/admin/order/importOrder`,
  `/admin/order/keLiPuImportOrder`,
  `/admin/order/importOrder`,
  `/admin/order/batchAgainSendOrderCheck`,
  `/admin/order/batchAgainOrderSend`,
  `/admin/offlineBusiness/deliveryOrder/purchaseBatchCheckPay`,
  `/admin/offlineBusiness/deliveryOrder/purchaseBatchPay`,
  `/admin/offlineBusiness/deliveryOrder/finBatchCheckPay`,
  `/admin/offlineBusiness/deliveryOrder/finBatchPay`,
  `/admin/offlineBusiness/purchaseOrder/addressFileUpload`,
  `/admin/goodsCard/batchImportCard`,
  `/admin/boxBinding/importBoxBindingData`,
  `/admin/order/batchOrderSendCheck`,
  `/admin/order/batchOrderSend`,
  `/admin/order/batchPurchaseAuditPayCheck`,
  `/admin/order/batchPurchaseAuditPay`,
  `/admin/order/batchFinAuditPayCheck`,
  `/admin/order/batchFinAuditPay`,
  `/admin/project/scheme/salesImport`,
  `/admin/project/needGoods/operateImport`,
  `/admin/jkyLogisticsReconciliation/logisticsFees/importLogistics`,
  `/admin/jkyLogisticsReconciliation/logisticsFees/importLogisticsCheck`,
  `/admin/jkyLogisticsReconciliation/jkyOrder/importJkyOrder`,
  `/admin/jkyLogisticsReconciliation/jkyOrder/importJkyOrderCheck`,
  `/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiGoodsOrderCheck`,
  `/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiGoodsOrder`,
  `/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiIncomeDetail`,
  `/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiIncomeDetailCheck`,
  `/admin/goods/importGoodsSpu`,
  `/admin/orderExport/fileOrderImport`
]
service.interceptors.request.use(
  (config) => {
    if (getToken()) {
      config.headers['adminlogintoken'] = getToken() // 让每个请求携带自定义token 请根据实际情况自行修改
    }
    if (fileUrl.includes(config.url)) config.headers['Content-Type'] = 'multipart/form-data'
    if (config.data?.cancleRef) {
      delete config.data.cancleRef
    }
    return config
  },
  (error) => {
    // do something with request error
    console.log(error) // for debug
    return Promise.reject(error)
  }
)

// response interceptor
service.interceptors.response.use(
  /**
   * If you want to get http information such as headers or status
   * Please return  response => response
   */

  /**
   * Determine the request status by custom code
   * Here is just an example
   * You can also judge the status by HTTP Status Code
   */
  (response) => {
    const res = response.data
    const userStore = useAuthStore()

    // if the custom code is not 20000, it is judged as an error.
    if (res.resCode !== '200') {
      const msg = res.msg || 'Error'
      if (res.resCode === '500' || res.resCode === '5050') {
        ElMessage({
          message: msg,
          type: 'error',
          duration: 3 * 1000
        })
      }

      if (res.resCode === '501') {
        ElMessageBox.alert(msg, '提示', {
          confirmButtonText: '确定',
          customClass: 'message-alert'
        })
      }

      if (res.resCode === '401') {
        // 重新登录
        if (!userStore.isShowLoginConfirm) {
          ElMessageBox.confirm('登录状态已过期，您可以继续留在该页面，或者重新登录', '系统提示', {
            confirmButtonText: '重新登录',
            showCancelButton: false,
            closeOnClickModal: false,
            showClose: false,
            type: 'warning'
          }).then(() => {
            removeToken()
            window.location.reload()
          })
          userStore.setIsShowLoginConfirm(true)
        }
        return res
      }

      window.addEventListener('unhandledrejection', (event) => {
        event.preventDefault()
      })
    }
    return res
  },
  (error) => {
    if (axios.isCancel(error)) return
    ElMessage({
      message: error,
      type: 'error',
      duration: 5 * 1000
    })
    return Promise.reject(error)
  }
)

export default service
