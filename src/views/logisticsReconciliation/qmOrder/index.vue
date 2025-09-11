<template>
  <PageWrapLayout>
    <TableWithSearchForm
      ref="tableRef"
      label-width="130px"
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      :hasExpand="true"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      :searchFormRules="searchFormRules"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <goodsSaleImportButton ref="saleRef" @submitFileForm="submitFileForm" />
        <moneyImportButton ref="moneyRef" @submitFileForm="submitFileForm" />
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import goodsSaleImportButton from '@views/logisticsReconciliation/components/goodsSaleImportButton.vue'
import moneyImportButton from '@views/logisticsReconciliation/components/moneyImportButton.vue'
import {
  queryQiMaiOrderList,
  importQiMaiGoodsOrderCheck,
  importQiMaiIncomeDetailCheck,
  importQiMaiGoodsOrder,
  importQiMaiIncomeDetail
} from '@/apis/logisticsReconciliation/index'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'QmOrder'
})

const tableRef = ref()
const saleRef = ref()
const moneyRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10,
  queryStatus: 1
}
let pagination = reactive(initParmas)
const searchFormRules = reactive({})

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const onRefresh = () => {
  getList()
}

const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, initParmas)
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  queryQiMaiOrderList(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
      console.log('getList加载完了')
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else {
        searchParams[item.name] =
          Array.isArray(item?.value) && item.value[0] === null && item.value[1] === null
            ? undefined
            : item?.value
      }
    }
  }
  return searchParams
}
// 核对订单文件
const submitFileForm = (data, type) => {
  const formData = new FormData()
  formData.append('file', data)

  return new Promise(async (resolve, reject) => {
    let result = {}
    try {
      let func = type === 'sale' ? importQiMaiGoodsOrderCheck : importQiMaiIncomeDetailCheck
      result = await func(formData)
    } catch (err) {
      console.log('err', err)
      resolve(false)
    }

    console.log('>>>>> 导入校验', result)
    if (result.resCode === '200') {
      if (result?.data?.importWarn) {
        const items = [result?.data?.importWarn]
        let htmlContent = items
            .map(
              (item) => `<div>
            <div class="error-item">${item}</div>
          </div>`
            )
            .join(''),
          footer = ''

        ElMessageBox.confirm(
          `<div>
              <div class="scroll-body">
              ${htmlContent}
              </div>
              ${footer}
              </div>`,
          '提示',
          {
            showConfirmButton: type === 'sale',
            dangerouslyUseHTMLString: true,
            confirmButtonText: '确认导入',
            cancelButtonText: '关 闭',
            iconClass: '',
            type: 'warning',
            customClass: 'confirm-scroll'
          }
        )
          .then(() => {
            // 点击确认
            resolve(true)
          })
          .catch(() => {
            // 点击取消
            resolve(false)
          })
      } else {
        resolve(true)
      }
    } else {
      resolve(false)
    }
  }).then((isPass) => {
    if (!isPass) {
      if (type === 'money') {
        moneyRef.value?.setLoading(false)
      } else {
        saleRef.value?.setLoading(false)
      }
      return
    }
    let func = type === 'sale' ? importQiMaiGoodsOrder : importQiMaiIncomeDetail
    // 点击确认
    func(formData).then((res) => {
      if (type === 'money') {
        moneyRef.value?.setLoading(false)
      } else {
        saleRef.value?.setLoading(false)
      }
      if (res.resCode === '200') {
        if (type === 'money') {
          moneyRef.value?.close()
        } else {
          saleRef.value?.close()
        }
        ElMessage.success(`导入成功条数：${res.data.totalCount}条`)
        onRefresh()
      }
    })
  })
}
onActivated(() => {
  getList()
})
</script>
