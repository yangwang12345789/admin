<template>
  <div>
    <el-dialog
      :title="type === 'view' ? '查看商品信息' : '审核商品信息'"
      :model-value="modelValue"
      width="900px"
      modal-class="modal"
      append-to-body
      :close-on-click-modal="false"
      @close="close"
      :align-center="true"
    >
      <el-form ref="forRef" :model="form" label-width="120px" :disabled="true">
        <el-form-item label="商品变更类型" prop="changeType">
          <EnumTag
            :mapping="changeTypeOptionsMapping"
            name="changeType"
            :scope="{
              row: form
            }"
            :isSpan="true"
          />
        </el-form-item>

        <el-form-item label="商品编码" prop="goodsNo">
          <Input v-model="form.goodsNo" :disabled="true" />
        </el-form-item>

        <el-form-item label="商品名称" prop="goodsName">
          <Input v-model="form.goodsName" :disabled="true" />
        </el-form-item>
        <el-form-item label="申请人" prop="createBy">
          <Input v-model="form.createBy" placeholder="请输入申请人" :disabled="true" />
        </el-form-item>

        <p>
          <el-table :border="true" :data="form.goodsChangeInfoList">
            <el-table-column prop="statsDescribe" align="center" />
            <el-table-column prop="beforeStatsValue" label="变更前" align="center">
              <template #default="scope">
                <div
                  v-if="
                    ['goodsUrl', 'goodsRollUrl', 'goodsDetailUrl'].includes(scope.row.statsName) &&
                    scope.row.beforeStatsValue
                  "
                  @click="handleViewGoodsInfo(scope.row, scope.row.beforeStatsValue)"
                  class="link"
                >
                  查看图片
                </div>
                <div
                  v-else-if="
                    ['goodsSkuList'].includes(scope.row.statsName) && scope.row.beforeStatsValue
                  "
                  @click="handleViewGoodsInfo(scope.row, scope.row.beforeStatsValue)"
                  class="link"
                >
                  查看规格
                </div>
                <div v-else>{{ scope.row.beforeStatsValue || '-' }}</div>
              </template>
            </el-table-column>
            <el-table-column prop="afterStatsValue" label="变更后" align="center">
              <template #default="scope">
                <div
                  v-if="
                    ['goodsUrl', 'goodsRollUrl', 'goodsDetailUrl'].includes(scope.row.statsName) &&
                    scope.row.afterStatsValue
                  "
                  @click="handleViewGoodsInfo(scope.row, scope.row.afterStatsValue)"
                  class="link"
                >
                  查看图片
                </div>
                <div
                  v-else-if="
                    ['goodsSkuList'].includes(scope.row.statsName) && scope.row.afterStatsValue
                  "
                  @click="handleViewGoodsInfo(scope.row, scope.row.afterStatsValue)"
                  class="link"
                >
                  查看规格
                </div>
                <div v-else>{{ scope.row.afterStatsValue || '-' }}</div>
              </template>
            </el-table-column>
          </el-table>
        </p>
        <el-form-item label="申请备注" prop="applyRemark">
          <div class="log">{{ form.applyRemark }}</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="close">关 闭</el-button>
          <el-button
            v-show="type !== 'view'"
            type="primary"
            :loading="loading"
            @click="submitPriceForm"
            >审核通过</el-button
          >
          <el-button v-show="type !== 'view'" @click="auditRefuseForm" type="danger" plain
            >审核驳回</el-button
          >
        </div>
      </template>
    </el-dialog>
    <template v-if="dialogVisible">
      <changeGoodsSkusHistoryDialog v-model="dialogVisible" :data="dialogData" />
    </template>
  </div>
</template>
<script setup>
import { reactive, ref } from 'vue'
import changeGoodsSkusHistoryDialog from '@views/goods/changeRecord/changeGoodsSkusHistoryDialog.vue'
import {
  changeTypeOptionsMapping,
  initialAuditPass,
  recheckAuditPass,
  auditRefuse
} from '@/apis/goods/changeRecord'
import { ElMessage, ElMessageBox } from 'element-plus'

const dialogVisible = ref(false)
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const loading = ref(false)
const formRef = ref(props.data)
let form = ref(props.data)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

/** 审核通过提交按钮 */
const submitPriceForm = () => {
  let func
  loading.value = true
  if (props.type === 'openAudit') {
    func = initialAuditPass
  } else if (props.type === 'audit') {
    func = recheckAuditPass
  }
  func({ id: form.value.id }).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      ElMessage.success('审核通过')
      close()
      emit('onRefresh')
    }
  })
}
/** 审核驳回按钮操作 */
const auditRefuseForm = () => {
  ElMessageBox.prompt('', '审核驳回', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入审核驳回理由',
    inputType: 'textarea'
  })
    .then(({ value }) => {
      const data = {
        id: form.value.id,
        operateRemark: value,
        auditType: ''
      }
      if (props.type === 'openAudit') {
        data.auditType = 1
      } else if (props.type === 'audit') {
        data.auditType = 2
      }
      auditRefuse(data).then((response) => {
        if (response.resCode === '200') {
          ElMessage.success('驳回成功')
          close()
          emit('onRefresh')
        }
      })
    })
    .catch(() => {})
}
let dialogData = ref()
const handleViewGoodsInfo = (row, val) => {
  dialogData.value = row
  if (['goodsUrl', 'goodsRollUrl', 'goodsDetailUrl'].includes(row.statsName)) {
    dialogData.value.imgUrls = val.split(',')
  } else {
    dialogData.value.goodsSkusInfoList = val
  }
  dialogVisible.value = true
}
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: center;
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
</style>
