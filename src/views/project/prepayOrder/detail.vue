<template>
  <PageWrapLayout class="page">
    <div class="page-detail">
      <el-form
        class="my-form"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="120px"
        :disabled="['view', 'opeAudit', 'finAudit'].includes(type)"
        :scroll-to-error="true"
      >
        <el-form-item label="预付款单名称" prop="prepayOrderName">
          <Input v-model="form.prepayOrderName" placeholder="请输入预付款单名称" />
        </el-form-item>
        <el-form-item label="采购订单名称" prop="purchaseOrderName">
          <Input
            v-model="form.purchaseOrderName"
            placeholder="请输入采购订单名称"
            :disabled="true"
          />
        </el-form-item>
        <el-form-item label="项目编号" prop="projectNo">
          <Input v-model="form.projectNo" placeholder="请输入项目编号" :disabled="true" />
          <div @click="handleProject" class="link">查看项目信息</div>
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <Input v-model="form.projectName" placeholder="请输入项目名称" :disabled="true" />
        </el-form-item>

        <el-form-item label="商品信息" class="input-required width-all">
          <addProjectSchemeDetailGoods
            v-model="form.schemeDTOList"
            ref="addProjectSchemeDetailGoodsRef"
            type="view"
            :disabled="true"
            :hasDelete="true"
            @calcProjectGoodsCostMoneyTotal="onDelete"
          />
        </el-form-item>

        <el-form-item label="供应商金额" class="width-all">
          <el-table :data="form.supplierPriceList" :border="true">
            <el-table-column type="index" align="center" width="60" />
            <el-table-column prop="supName" label="供应商名称" align="center">
              <template #default="scope">
                <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
              </template>
            </el-table-column>
            <el-table-column prop="totalPrepayPrice" label="结算价" align="center" />
          </el-table>
        </el-form-item>
        <el-form-item label="预付款金额" prop="prepayPrice">
          <Input v-model="form.prepayPrice" :disabled="true" placeholder="请输入预付款金额" />
        </el-form-item>
        <el-form-item label="申请备注" prop="applyRemark" class="width-all">
          <Input
            v-model="form.applyRemark"
            type="textarea"
            :rows="4"
            placeholder="请输入申请备注"
          />
        </el-form-item>
        <!-- <template v-if="!['order', 'edit'].includes(type)">
          <el-form-item label="审核备注" class="width-all">
            <div class="log">{{ form.operateRemark }}</div>
          </el-form-item>
        </template> -->
      </el-form>
      <div class="fixed-dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button
          v-if="['order', 'edit'].includes(type)"
          type="primary"
          :loading="isLoadingSubmit"
          @click="submitForm"
          >提 交</el-button
        >
        <el-button
          v-if="['opeAudit', 'finAudit'].includes(type)"
          @click="auditRefuseForm"
          type="danger"
          plain
          >审核驳回</el-button
        >
        <el-button
          v-if="['opeAudit', 'finAudit'].includes(type)"
          type="primary"
          @click="auditPassForm"
          >审核通过</el-button
        >
      </div>
    </div>
    <template v-if="printDialogVisible">
      <printDialog v-model="printDialogVisible" :data="printDialogData" :hasPrint="false" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import {
  reapplyOfflinePrepayOrderInfoById,
  updatePrepayOrder,
  getPrepayOrderInfo,
  getInfoByprepayOrderId,
  savePrepayOrder,
  opeAuditPass,
  opeAuditRefuse,
  finAuditPass,
  finAuditRefuse,
  organizeBySupName
} from '@/apis/project/prepayOrder'

import {
  sendTypeOptionsMapping,
  getPrintInfo,
  flattenSchemeData,
  unflattenData
} from '@/apis/project/order'
import printDialog from '@views/components/printDialog.vue'
import addProjectSchemeDetailGoods from '@views/project/components/detail/addProjectSchemeDetailGoods.vue'
import { computed, reactive, ref, nextTick, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps([
  'type',
  'projectId',
  'purchaseOrderId',
  'prepayOrderId',
  'prepayOrderName'
])
const emit = defineEmits(['close', 'onRefresh'])
const type = computed(() => props.type)

const formRef = ref()

const initForm = {
  orderSource: 2,
  schemeDTOList: [],
  orderType: 1,
  addressType: 1,
  prepayPrice: 0
}
let form = ref(initForm)
const initFormDefaultRef = ref(initForm)
const rules = reactive({
  purchaseOrderName: [{ required: true, message: '采购订单名称不能为空', trigger: 'blur' }],
  addressFile: [{ required: true, message: '地址附件不能为空', trigger: 'change' }],
  prepayOrderName: [{ required: true, message: '预付款单名称不能为空', trigger: 'blur' }]
})

const printDialogVisible = ref(false)
const printDialogData = ref(false)
const handleProject = () => {
  let projectId = props.projectId || form.value.projectId
  if (projectId === null) {
    ElMessage.warning('暂无项目信息')
    return
  }
  getPrintInfo(projectId === null ? 0 : projectId).then((response) => {
    if (response.resCode === '200') {
      printDialogVisible.value = true
      printDialogData.value = response.data || {}.projectVO
      if (response.data.expectDueTime) {
        printDialogData.value.expectDueTime =
          typeof response.data?.expectDueTime === 'string'
            ? response.data?.expectDueTime.substring(0, 10)
            : null
      }
    }
  })
}

/** 提交按钮 */
const isLoadingSubmit = ref(false)
const submitForm = () => {
  const type = props.type
  const { schemeDTOList, ...formData } = form.value
  if (Array.isArray(schemeDTOList)) {
    formData.schemeDTOList = unflattenData(schemeDTOList, ['purchaseOrderGoodsId'])
    console.log('formData.schemeDTOList', formData.schemeDTOList)
  }
  formRef.value.validate((valid) => {
    if (valid) {
      if (['order', 'edit'].includes(type)) {
        isLoadingSubmit.value = true
        let func = type === 'order' ? savePrepayOrder : updatePrepayOrder
        func(formData).then((response) => {
          isLoadingSubmit.value = false
          if (response.resCode === '200') {
            ElMessage.success('生成成功')
            onRefresh()
          }
        })
      }
    } else {
      console.log(valid)
    }
  })
}
const auditPassForm = () => {
  const type = props.type
  formRef.value.validate((valid) => {
    if (valid) {
      let func
      if (type === 'opeAudit') {
        func = opeAuditPass
      } else if (type === 'finAudit') {
        func = finAuditPass
      }
      ElMessageBox.prompt('', '审核', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPlaceholder: '请输入审核备注',
        inputType: 'textarea'
      }).then(({ value }) => {
        const data = {
          prepayOrderId: form.value.prepayOrderId,
          operateRemark: value
        }
        func(data).then((response) => {
          if (response.resCode === '200') {
            ElMessage.success('审核成功')
            onRefresh()
          }
        })
      })
    }
  })
}
/** 审核驳回按钮操作 */
const auditRefuseForm = () => {
  const type = props.type
  ElMessageBox.prompt('', '审核驳回', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入审核驳回理由',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      prepayOrderId: form.value.prepayOrderId,
      operateRemark: value
    }
    let func
    if (type === 'opeAudit') {
      func = opeAuditRefuse
    } else if (type === 'finAudit') {
      func = finAuditRefuse
    }
    func(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('驳回成功')
        onRefresh()
      }
    })
  })
}

const onDelete = () => {
  nextTick(() => {
    calcSupplierPriceList()
  })
}

// 重置
const resetForm = () => {
  formRef.value?.resetFields()
  form.value = initFormDefaultRef.value
  form.value.schemeDTOList = []

  addProjectSchemeDetailGoodsRef.value?.setDefaultValue([])
}
const onRefresh = () => {
  emit('close')
  emit('onRefresh')
}

const close = () => {
  emit('close')
}
// 商品按照供应商分组  ，所有商品： 方案数量 * 单份数量  * 结算价（代发、集采根据类型判断）  之和
const calcSupplierPriceList = () => {
  let suppliers = organizeBySupName(form.value.schemeDTOList)
  console.log('>>>> schemeDTOList', form.value.schemeDTOList)
  console.log('>>>> suppliers', suppliers)

  // 整数化计算以避免精度问题
  const scaleFactor = 100 // 放大倍数，避免浮动精度问题

  suppliers = suppliers.map((supplier) => {
    const totalPrepayPrice = supplier.goodsList.reduce((total, item) => {
      const itemPrice = item[sendTypeOptionsMapping.get(item.sendType)?.spu]
      console.log('>>> itemPrice', itemPrice, item.schemeNum, item.goodsNum)
      return total + itemPrice * item.schemeNum * item.goodsNum * scaleFactor
    }, 0)

    // 缩小回小数并保留两位小数
    supplier.totalPrepayPrice = parseFloat((totalPrepayPrice / scaleFactor).toFixed(2))
    return supplier
  })

  form.value.supplierPriceList = suppliers

  // 计算总预付款价格，确保值为数值类型
  let prepayPrice = suppliers.reduce((total, item) => {
    return total + Number(item.totalPrepayPrice)
  }, 0)

  form.value.prepayPrice = parseFloat(prepayPrice.toFixed(2))
  console.log('<<< suppliers', suppliers)
}

const addProjectSchemeDetailGoodsRef = ref(0)
const getDetail = () => {
  let func = getPrepayOrderInfo,
    id = props.prepayOrderId
  if (!props.prepayOrderId) {
    func = getInfoByprepayOrderId
    id = props.purchaseOrderId
  }
  if (props.type === 'edit') {
    func = reapplyOfflinePrepayOrderInfoById
  }

  func(id).then((response) => {
    const data = response.data

    form.value = { ...data }
    if (props.prepayOrderId) {
      form.value.prepayOrderId = props.prepayOrderId
    }
    if (props.prepayOrderName) {
      form.value.prepayOrderName = props.prepayOrderName
    }

    if (Array.isArray(data.schemeDTOList) && data.schemeDTOList.length > 0) {
      const arraylist = flattenSchemeData(
        data.schemeDTOList.map((row, index) => {
          row.schemeIndex = index + 1
          return row
        }),
        1,
        ['purchaseOrderGoodsId']
      )
      console.log('>>> arraylist', arraylist)
      form.value.schemeDTOList = arraylist

      nextTick(() => {
        calcSupplierPriceList()
        addProjectSchemeDetailGoodsRef.value?.setDefaultValue(form.value.schemeDTOList)
      })
    }
  })
}

onMounted(() => {
  getDetail()
})
</script>
<style lang="scss" scoped>
.page-detail {
  min-height: 700px;
  .my-form {
    background-color: #fff;
    padding: 24px;
    display: flex;
    flex-wrap: wrap;

    > .el-form-item {
      width: 33%;
      margin-right: 0 !important;
      align-items: flex-start;
      &.width-all {
        width: 100% !important;
      }
      &.flex-center {
        align-items: center;
      }
    }
    .flex-item {
      display: flex !important;
      flex-wrap: nowrap;
    }
  }
}
.flex {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24px;

  .flex-1 {
    flex: 1;
  }
}
.log {
  background-color: #f5f7fa;
  border: 1px solid #dfe4ed;
  color: #303030;
  padding: 5px 15px;
  display: block;
  line-height: 1.5;
  border-radius: 4px;
  white-space: pre-wrap;
  min-height: 70px;
  width: 100%;
}
.see-pro {
  display: block;
  cursor: pointer;
  color: #4d88fe;
}
.ell {
  width: 260px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
