<template>
  <PageWrapLayout class="page">
    <div class="page-detail">
      <el-form
        class="my-form"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="120px"
        :disabled="['view', 'dgmAudit'].includes(type)"
        :scroll-to-error="true"
      >
        <el-form-item label="采购订单名称" prop="purchaseOrderName">
          <Input v-model="form.purchaseOrderName" placeholder="请输入采购订单名称" />
        </el-form-item>

        <el-form-item label="项目编号" prop="projectNo">
          <Input v-model="form.projectNo" placeholder="请输入项目编号" :disabled="true" />
          <span @click="handleProject" class="see-pro">查看项目信息</span>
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
          />
        </el-form-item>

        <el-form-item class="width-all" label="总成本价(转换后)" prop="totalCostPrice">
          <Input
            v-model="form.totalCostPrice"
            :disabled="true"
            placeholder="请输入总成本价(转换后)"
            style="width: 260px"
          />
        </el-form-item>

        <el-form-item label="地址类型" prop="addressType" class="input-required">
          <el-radio-group v-model="form.addressType" :disabled="true">
            <el-radio :value="1">单个地址</el-radio>
            <el-radio :value="2">多个地址</el-radio>
          </el-radio-group>
        </el-form-item>

        <template v-if="form.addressType === 1">
          <el-form-item label="收货人名称" prop="name">
            <Input v-model="form.name" placeholder="请输入收货人名称" :disabled="true" />
          </el-form-item>
        </template>
        <template v-if="form.addressType === 1">
          <el-form-item label="收货人手机号" prop="mobile">
            <Input
              v-model="form.mobile"
              maxlength="11"
              placeholder="请输入收货人手机号"
              :disabled="true"
            />
          </el-form-item>
        </template>
        <el-form-item class="width-all" label="地址" prop="address" v-show="form.addressType === 1">
          <Input
            v-model="form.address"
            type="textarea"
            :rows="4"
            placeholder="请输入地址"
            :disabled="true"
          />
        </el-form-item>

        <el-form-item
          class="file width-all"
          label="地址附件"
          prop="addressUrl"
          v-show="form.addressType === 2"
        >
          <UploadList
            ref="addressUrlRef"
            v-model="form.addressUrl"
            :limit="1"
            @onSuccess="onValidate('addressUrl')"
            :disabled="true"
          />
          <div class="width-all" style="color: red; margin-top: 5px; line-height: 1">
            <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
          </div>
        </el-form-item>

        <template v-if="!['order', 'edit'].includes(type)">
          <el-form-item label="审核备注" class="width-all">
            <div class="log">{{ form.operateRemark }}</div>
          </el-form-item>
        </template>
      </el-form>
      <div class="fixed-dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button
          v-if="['order', 'edit'].includes(type)"
          type="primary"
          :loading="loading"
          @click="submitForm"
          >提 交</el-button
        >
        <el-button
          v-if="['dgmAudit'].includes(type)"
          :loading="refuseLoading"
          @click="auditRefuseForm"
          type="danger"
          plain
          >审核驳回</el-button
        >
        <el-button
          v-if="['dgmAudit'].includes(type)"
          type="primary"
          :loading="passLoading"
          @click="submitForm"
          >审核通过</el-button
        >
      </div>
    </div>
    <template v-if="printDialogVisible">
      <printDialog v-model="printDialogVisible" :data="printDialogData" :hasPrint="false" />
    </template>

    <template v-if="refuseDialogVisible">
      <refuseFormDialog v-model="refuseDialogVisible" :type="type" :data="refuseFormDialogData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import {
  getInfoByProjectId,
  getPurchaseOrder,
  savePurchaseOrder,
  updatePurchaseOrder,
  dgmAuditPass,
  dgmAuditRefuse
} from '@/apis/project/purchaseOrder'
import { getPrintInfo, flattenSchemeData, unflattenData } from '@/apis/project/order'
import printDialog from '@views/components/printDialog.vue'
import addProjectSchemeDetailGoods from '@views/project/components/detail/addProjectSchemeDetailGoods.vue'
import refuseFormDialog from '@views/project/components/detail/refuseFormDialog.vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { computed, reactive, ref, onMounted, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps(['type', 'projectId', 'purchaseOrderId'])
const emit = defineEmits(['close', 'onRefresh'])

const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=收货信息表.xls'
const addProjectSchemeDetailGoodsRef = ref()

const type = computed(() => props.type)

const formRef = ref()

const initForm = {
  schemeDTOList: [],
  orderType: 1,
  addressType: 1,
  totalCostPrice: 0
}
const initFormDefaultRef = ref(initForm)
let form = ref(initForm)
const rules = reactive({
  purchaseOrderName: [{ required: true, message: '采购订单名称不能为空', trigger: 'blur' }]
})
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const loading = ref(false)
const passLoading = ref(false)
const refuseLoading = ref(false)

const addressUrlRef = ref()

const printDialogVisible = ref(false)
const printDialogData = ref(false)
const handleProject = () => {
  let projectId = props.projectId ? props.projectId : form.value.projectId
  if (projectId === null) {
    ElMessage.warning('暂无项目信息')
    return
  }
  getPrintInfo(projectId === null ? 0 : projectId).then((response) => {
    if (response.resCode === '200') {
      printDialogVisible.value = true
      printDialogData.value = response.data || {}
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
const submitForm = () => {
  const type = props.type
  const { schemeDTOList, purchaseOrderId, ...formData } = form.value
  if (Array.isArray(schemeDTOList)) {
    formData.schemeDTOList = unflattenData(schemeDTOList)
    console.log('formData.schemeDTOList', formData.schemeDTOList)
  }
  if (form.value.addressUrl && Array.isArray(form.value.addressUrl)) {
    formData.addressUrl = form.value.addressUrl.map((item) => item?.fileUrl).join(',')
  }

  formRef.value.validate((valid) => {
    if (valid) {
      if (['order', 'edit'].includes(type)) {
        loading.value = true
        let func = savePurchaseOrder,
          msg = '新增成功'
        if (type === 'edit') {
          func = updatePurchaseOrder
          msg = '修改成功'
          formData.purchaseOrderId = purchaseOrderId
        }
        func(formData).then((response) => {
          loading.value = false
          if (response.resCode === '200') {
            ElMessage.success(msg)
            onRefresh()
          }
        })

        return
      }

      ElMessageBox.prompt('', '审核', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPlaceholder: '请输入审核备注',
        inputType: 'textarea'
      }).then(({ value }) => {
        const data = {
          purchaseOrderId,
          operateRemark: value
        }
        loading.value = true
        dgmAuditPass(data).then((response) => {
          loading.value = false
          if (response.resCode === '200') {
            ElMessage.success('审核成功')
            onRefresh()
          }
        })
      })
    } else {
      console.log(valid)
    }
  })
}
/** 审核驳回按钮操作 */
const refuseFormDialogData = ref()
const refuseDialogVisible = ref(false)
const auditRefuseForm = () => {
  const type = props.type
  if (type === 'dgmAudit') {
    ElMessageBox.prompt('', '审核驳回', {
      confirmButtonText: '提交',
      cancelButtonText: '取消',
      inputPlaceholder: '请输入审核驳回理由',
      inputType: 'textarea'
    })
      .then(({ value }) => {
        const data = {
          purchaseOrderId: form.value.purchaseOrderId,
          operateRemark: value
        }
        refuseLoading.value = true
        dgmAuditRefuse(data).then((response) => {
          refuseLoading.value = false
          if (response.resCode === '200') {
            ElMessage.success('驳回成功')
            onRefresh()
          }
        })
      })
      .catch((action) => {
        refuseLoading.value = false
      })
  } else {
    refuseFormDialogData.value = {
      purchaseOrderId: form.value.purchaseOrderId,
      projectType: form.value.projectType,
      projectStatus: form.value.projectStatus,
      businessType: form.value.businessType
    }
    refuseDialogVisible.value = true
  }
}

// 重置
const resetForm = () => {
  formRef.value?.resetFields()
  form.value = initFormDefaultRef.value
  form.value.schemeDTOList = []

  addProjectSchemeDetailGoodsRef.value?.setDefaultValue([])
  addressUrlRef.value?.setFileList('')
}
const onRefresh = () => {
  emit('close')
  emit('onRefresh')
}

const close = () => {
  emit('close')
}

/** 获取生成采购订单详情详情 */
const getDetail = () => {
  let func = getPurchaseOrder,
    id = props.purchaseOrderId
  if (props.type == 'order') {
    func = getInfoByProjectId
    id = props.projectId
  }
  func(id).then((response) => {
    const data = response.data

    form.value = { ...data }
    form.value.purchaseOrderName = response.data.projectName
    if (data.addressUrl) {
      const addressUrl = data.addressUrl.split(',')
      addressUrlRef.value?.setFileList(addressUrl.map((item) => ({ fileUrl: item })))
    }

    if (Array.isArray(data.schemeDTOList) && data.schemeDTOList.length > 0) {
      const arraylist = data.schemeDTOList.map((row, index) => {
        row.schemeIndex = index + 1
        return row
      })
      form.value.schemeDTOList = flattenSchemeData(arraylist, 1)
      nextTick(() => {
        addProjectSchemeDetailGoodsRef.value?.setDefaultValue(form.value.schemeDTOList)
      })
    }
  })
}

onMounted(() => {
  resetForm()
  if (props.type != 'add') {
    getDetail()
  }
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
.file {
  align-items: baseline;
}
</style>
