<template>
  <PageWrapLayout>
    <div class="page-detail page-project">
      <!-- 添加或修改参数配置对话框 -->
      <div class="form_info_wrap">
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="120px"
          :disabled="type === 'view'"
          :scroll-to-error="true"
          :scroll-into-view-options="options"
          class="my-form"
          mode="line"
        >
          <template v-if="[1, 2, 3].includes(form.projectType)">
            <el-form-item label="父项目编号" prop="parentProjectNo" class="input-required">
              <Input v-model="form.parentProjectNo" :disabled="true" placeholder="父项目编号" />
            </el-form-item>
          </template>
          <template v-if="form.projectNo">
            <el-form-item label="项目编号" prop="projectNo" class="input-required">
              <Input v-model="form.projectNo" :disabled="true" placeholder="项目编号" />
            </el-form-item>
          </template>
          <el-form-item label="项目名称" prop="projectName" class="input-required">
            <Input
              v-model="form.projectName"
              :disabled="isDisabled && type !== 'priceSupplement'"
              placeholder="客户名称+场景名称+年份+自定义"
            />
          </el-form-item>

          <el-form-item label="客户名称" prop="cusName" class="input-required">
            <AutoComplete
              v-model="form.cusName"
              placeholder="请输入客户名称"
              :suggestionsApi="queryCustomerByName"
              valueKey="customerId"
              nameKey="cusName"
              :highlightFirstItem="true"
              :disabled="isDisabled"
              @select="onSelectName"
              arrayKey="list"
            />
          </el-form-item>
          <el-form-item label="业务员" prop="salesName" class="input-required">
            <el-input v-model="form.salesName" :disabled="true" />
          </el-form-item>

          <el-form-item
            label="业务类型"
            prop="businessType"
            class="input-required flex-item flex-item-content"
          >
            <el-select
              v-model="form.businessType"
              :disabled="[1, 2, 3].includes(form.projectType) ? true : isDisabled"
              @change="changeBusinessType"
            >
              <el-option
                v-for="item in businessTypeOptions.filter((item) => item.value !== '')"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </el-select>
            <Input
              v-if="form.businessType == 6"
              style="margin-left: 10px"
              v-model="form.businessTypeRemark"
              :disabled="[1, 2, 3].includes(form.projectType) ? true : isDisabled"
              placeholder="其他业务类型"
            />
          </el-form-item>

          <el-form-item label="项目类型" prop="projectType" class="input-required">
            <el-select v-model="form.projectType" :disabled="true">
              <el-option
                v-for="item in projectTypeOptions"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </el-select>
          </el-form-item>
          <el-form-item
            label="项目场景"
            prop="projectScene"
            class="input-required flex-item flex-item-content"
          >
            <el-select v-model="form.projectScene" :disabled="isDisabled">
              <el-option
                v-for="item in projectSceneOptions.filter((item) => item.value !== '')"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </el-select>
            <Input
              v-if="form.projectScene == 0"
              v-model="form.sceneRemark"
              :disabled="isDisabled"
              placeholder="其他项目场景"
              style="margin-left: 10px"
            />
          </el-form-item>

          <template v-if="[0, 2].includes(form.projectType)">
            <el-form-item
              label="期望交付时间"
              prop="expectDueTime"
              class="input-required flex-item flex-item-content"
            >
              <el-date-picker
                v-model="form.expectDueTime"
                :default-time="getDefaultTime()"
                type="datetime"
                format="YYYY-MM-DD HH:mm:ss"
                value-format="YYYY-MM-DD HH:mm:ss"
                :disabled="isDisabled"
                placeholder="选择期望交付时间"
              />
              <el-select
                v-model="form.timeFrame"
                placeholder="请选择时段"
                :disabled="isDisabled"
                clearable
                style="width: 100px; margin-left: 10px"
              >
                <el-option label="全天" value="全天" />
                <el-option label="上午" value="上午" />
                <el-option label="下午" value="下午" />
                <el-option label="指定时间" value="指定时间" />
              </el-select>
            </el-form-item>

            <el-form-item label="交付地址" prop="dueAddress" class="input-required">
              <Input
                v-model="form.dueAddress"
                :disabled="isDisabled"
                placeholder="请输入交付地址"
              />
            </el-form-item>
            <template v-if="[2, 6, 7].includes(form.businessType)">
              <el-form-item
                label="收货地址类型"
                prop="addressType"
                class="input-required"
                :rules="[{ required: true, message: '请选择收货地址类型', trigger: 'change' }]"
              >
                <el-select
                  v-model="form.addressType"
                  :disabled="!['add', 'edit', 'highEdit', 'salesAudit'].includes(type)"
                >
                  <el-option :value="1" label="单个地址" />
                  <el-option :value="2" label="多个地址" />
                </el-select>
              </el-form-item>
              <template v-if="form.addressType === 1">
                <el-form-item label="收货人名称" prop="receiptName">
                  <Input
                    v-model="form.receiptName"
                    placeholder="请输入收货人名称"
                    :disabled="!['add', 'edit', 'highEdit', 'salesAudit'].includes(type)"
                  />
                </el-form-item>
                <el-form-item
                  label="收货人手机号"
                  prop="receiptMobile"
                  :rules="[
                    { validator: validatorPhone, message: '请输入有效手机号', trigger: 'blur' }
                  ]"
                >
                  <Input
                    v-model="form.receiptMobile"
                    placeholder="请输入收货人手机号"
                    :disabled="!['add', 'edit', 'highEdit', 'salesAudit'].includes(type)"
                  />
                </el-form-item>
                <el-form-item label="收货地址详情" prop="receiptAddress" class="width-all">
                  <Input
                    v-model="form.receiptAddress"
                    type="textarea"
                    :rows="4"
                    placeholder="请输入收货地址详情"
                    :disabled="!['add', 'edit', 'highEdit', 'salesAudit'].includes(type)"
                  />
                </el-form-item>
              </template>
            </template>
          </template>
          <el-form-item
            v-show="form.addressType === 2"
            class="file"
            label="收货地址附件"
            prop="addressUrl"
          >
            <UploadList
              ref="addressUrlRef"
              v-model="form.addressUrl"
              :limit="1"
              :disabled="!['add', 'edit', 'highEdit', 'salesAudit'].includes(type)"
            />
            <div class="width-all danger" style="line-height: 1">
              <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
            </div>
          </el-form-item>
          <el-form-item label="客户结算方式" prop="settlementType" class="input-required">
            <el-radio-group
              style="margin-right: 30px"
              v-model="form.settlementType"
              :disabled="isDisabled"
              v-for="item in settlementTypeOptions.filter((item) => item.value !== '')"
              :key="item.value"
            >
              <el-radio :value="item.value">{{ item.label }}</el-radio>
            </el-radio-group>
          </el-form-item>
          <template v-if="form.settlementType == 1">
            <el-form-item label="平台名称" prop="platformName" class="input-required">
              <AutoComplete
                v-model="form.platformName"
                placeholder="请输入平台名称"
                :suggestionsApi="queryPlatformByName"
                valueKey="pid"
                nameKey="platformName"
                :disabled="isDisabled"
                @select="onSelectPlatformName"
                arrayKey="platformList"
              />
            </el-form-item>
          </template>
          <el-form-item label="折扣率" prop="discountRate" class="input-required">
            <Input
              v-model="form.discountRate"
              :disabled="isDisabled"
              placeholder="请输入折扣率"
              @input="
                numberFn({
                  data: form,
                  name: 'discountRate'
                })
              "
            >
              <template #append>%</template>
            </Input>
          </el-form-item>

          <template v-if="form.projectType !== 3">
            <template v-if="[0, 1].includes(form.businessType)">
              <el-form-item label="礼券数据" class="input-required width-all flex-center">
                <addGiftCardFormItem
                  ref="addGiftCardFormItemRef"
                  v-model="form.boxDataList"
                  :type="type"
                  :disabled="isDisabled"
                  :boxCardCostRate="discountData.boxCardCostRate"
                  @onSubmitBookingForm="onSubmitBookingForm"
                  @onChangeRegistrationInfoSwitch="onChangeRegistrationInfoSwitch"
                  @onSubmitDialogForm="onSubmitDialogForm"
                  @onChangeDialogInfoSwitch="onChangeDialogInfoSwitch"
                  @calcProjectGoodsCostMoneyTotal="calcProjectGoodsCostMoneyTotal"
                  @setProjectSchemeSalesPrice="setProjectSchemeSalesPrice"
                  @calcBoxNominalCostPrice="calcBoxNominalCostPrice"
                  @changeCardType="changeCardType"
                />
              </el-form-item>
            </template>
            <template v-if="[4].includes(form.businessType)">
              <el-form-item label="卡券数据" class="input-required width-all flex-center">
                <addCoffeeCardFormItem
                  ref="addCoffeeCardFormItemRef"
                  v-model="form.coffeeCardDTOList"
                  :type="type"
                  :disabled="isDisabled"
                  :storeOptions="storeOptions"
                  :coffeeCardCostRate="discountData.coffeeCardCostRate"
                  @onSelectGoodsNoAndGoodsName="onSelectGoodsNoAndGoodsName"
                  @calcProjectGoodsCostMoneyByCoffeePrice="calcProjectGoodsCostMoneyByCoffeePrice"
                  @onInputCoffeeCardShowPrice="onInputCoffeeCardShowPrice"
                  @changeCardType="changeCardType"
                />
              </el-form-item>
            </template>
            <template
              v-if="
                [2, 7].includes(form.businessType) ||
                (form.boxDataList.length &&
                  form.boxDataList.some((group) => [3, 4].includes(group.boxType)))
              "
            >
              <el-form-item label="项目商品" class="input-required width-all">
                <addProjectSchemeDetailGoods
                  v-model="form.schemeDTOList"
                  ref="addProjectSchemeDetailGoodsRef"
                  :disabled="isDisabled"
                  :type="type"
                  :businessType="form.businessType"
                  @setProjectSchemeSalesPrice="setProjectSchemeSalesPrice"
                  @calcProjectGoodsCostMoneyTotal="calcProjectGoodsCostMoneyTotal"
                  @calcSchemeCostPrice="calcSchemeCostPrice"
                  @calcSchemeGoodsPrice="calcSchemeGoodsPrice"
                  @calcBoxNominalCostPrice="calcBoxNominalCostPrice"
                  @calcProjectSalesMoneyTotal="calcProjectSalesMoneyTotal"
                  @getSchemeSalesPriceDisabled="getSchemeSalesPriceDisabled"
                />
                <div style="padding: 10px">
                  <el-button
                    v-if="['add', 'edit', 'highEdit', 'refund', 'supplement'].includes(type)"
                    type="primary"
                    size="small"
                    icon="plus"
                    @click="addProjectGoodsSingle()"
                    >添加方案</el-button
                  >
                  <el-button
                    v-if="['opeAudit'].includes(type)"
                    type="warning"
                    size="small"
                    icon="download"
                    @click="handleExport"
                    :loading="exportLoading"
                    :disabled="exportLoading"
                    >采购导出</el-button
                  >
                  <el-button
                    v-if="['add', 'edit', 'opeAudit', 'supplement'].includes(type)"
                    type="primary"
                    size="small"
                    icon="upload"
                    @click="handleSalesImport"
                    >{{ type == 'opeAudit' ? '采购导入' : '销售导入' }}</el-button
                  >
                  <el-button
                    v-if="['opeAudit'].includes(type)"
                    type="primary"
                    size="small"
                    plain
                    icon="circle-check"
                    @click="saveDraftForm"
                    >保存草稿</el-button
                  >
                  <div
                    v-if="['add', 'edit'].includes(type)"
                    class="danger link"
                    style="display: inline-block; margin-left: 10px"
                  >
                    <el-icon><Download /></el-icon
                    ><a :href="uploadDownloadUrl">下载销售项目商品表示例</a>
                  </div>
                </div>
              </el-form-item>
            </template>
          </template>

          <el-form-item label="项目付款方式" prop="paymentType" class="input-required">
            <el-radio-group
              :key="item.value"
              style="margin-right: 30px"
              v-for="item in projectSettlementTypeOptions.filter((item) => item.value !== '')"
              v-model="form.paymentType"
              :disabled="isDisabled"
            >
              >
              <el-radio :value="item.value">{{ item.label }}</el-radio>
            </el-radio-group>
          </el-form-item>

          <template v-if="form.paymentType == 1">
            <el-form-item
              label="账期"
              prop="paymentDays"
              :rules="[{ required: true, message: '请输入账期', trigger: 'blur' }]"
            >
              <Input
                v-model="form.paymentDays"
                :disabled="isDisabled"
                placeholder="请输入账期"
                @input="
                  numberFn({
                    data: form,
                    name: `paymentDays`,
                    isInt: true
                  })
                "
              >
                <template #append>天</template>
              </Input>
            </el-form-item>
          </template>
          <el-form-item
            label="项目销售金额"
            prop="projectSalesMoney"
            class="input-required relative"
          >
            <span v-if="form.projectType === 1 && form.projectSalesMoney != 0" class="split"
              >-</span
            >
            <Input
              v-model="form.projectSalesMoney"
              :class="form.projectType === 1 ? 'projectRefund' : ''"
              :disabled="
                [0, 1, 2, 4, 7].includes(form.businessType) ||
                !['add', 'highEdit', 'edit'].includes(type)
              "
              placeholder="请输入项目销售金额"
              @keyup="calcProjectTotalCostMoneyAndProjectGrossMargin"
              @input="
                numberFn({
                  data: form,
                  name: `projectSalesMoney`
                })
              "
            />
          </el-form-item>
          <el-form-item
            label="项目商品成本价"
            prop="projectGoodsCostMoney"
            class="flex-item flex-item-content"
            :rules="
              type === 'priceSupplement'
                ? [
                    {
                      required: true,
                      message: '请输入项目商品成本价',
                      trigger: 'blur',
                      validator: validateEmpty
                    }
                  ]
                : []
            "
          >
            <span v-if="form.projectType === 1 && form.projectGoodsCostMoney != 0" class="split"
              >-</span
            >
            <Input
              v-model="form.projectGoodsCostMoney"
              :class="form.projectType === 1 ? 'projectRefund' : ''"
              :disabled="
                form.projectType === 3
                  ? false
                  : form.businessType == 4
                    ? true
                    : (type === 'opeAudit' && [0, 1, 2, 7].includes(form.businessType)) ||
                      !['opeAudit', 'highEdit', 'priceSupplement'].includes(type)
              "
              placeholder="请输入项目商品成本价"
              @input="
                numberFn({
                  data: form,
                  name: `projectGoodsCostMoney`
                })
              "
              @keyup="calcProjectTotalCostMoneyAndProjectGrossMargin"
            />
          </el-form-item>
          <el-form-item
            label="项目其他成本价"
            prop="projectOtherCostMoney"
            class="flex-item flex-item-content"
          >
            <span
              v-if="form.projectType === 1 && form.projectOtherCostMoney !== 0"
              class="split"
              style="left: 5px"
              >-</span
            >
            <Input
              v-model="form.projectOtherCostMoney"
              :disabled="true"
              placeholder="请输入项目其他成本价"
            />
            <el-button
              v-if="
                [
                  'add',
                  'edit',
                  'highEdit',
                  'opeAudit',
                  'priceSupplement',
                  'refund',
                  'supplement'
                ].includes(type)
              "
              type="primary"
              size="small"
              icon="plus"
              @click="handleProjectOtherCost('add')"
              style="margin-left: 10px; flex-shrink: 0"
              >{{ type === 'add' ? '添加成本' : '编辑成本' }}</el-button
            >
            <span
              v-else
              style="margin-left: 10px; flex-shrink: 0"
              class="link"
              @click="handleProjectOtherCost('view')"
              >查看</span
            >
          </el-form-item>
          <el-form-item label="项目总成本价" prop="projectTotalCostMoney">
            <span v-if="form.projectType === 1 && form.projectTotalCostMoney != 0" class="split"
              >-</span
            >
            <Input
              v-model="form.projectTotalCostMoney"
              :class="form.projectType === 1 ? 'projectRefund' : ''"
              :disabled="true"
              placeholder="请输入项目总成本价"
            />
          </el-form-item>
          <el-form-item label="项目毛利率" prop="projectGrossMargin">
            <Input
              v-model="form.projectGrossMargin"
              :disabled="true"
              placeholder="请输入项目毛利率"
            />
          </el-form-item>

          <el-form-item label="项目备注" prop="projectRemark" class="width-all">
            <Input
              v-model="form.projectRemark"
              :rows="3"
              :disabled="isDisabled && type !== 'priceSupplement'"
              type="textarea"
              placeholder="请输入项目备注信息"
            />
          </el-form-item>

          <el-form-item
            v-show="form.projectType !== 3"
            label="销售附件"
            prop="salesUrl"
            class="flex-item width-all"
          >
            <UploadList v-model="form.salesUrl" :disabled="isDisabled" ref="salesUrlRef" />
          </el-form-item>

          <el-form-item
            v-show="!['add', 'refund', 'supplement', 'priceSupplement'].includes(type)"
            label="采购审核附件"
            prop="operateUrl"
            class="width-all"
          >
            <UploadList
              ref="operateUrlRef"
              v-model="form.operateUrl"
              :disabled="!['opeAudit', 'highEdit'].includes(type)"
            />
          </el-form-item>

          <el-form-item
            v-show="!['refund', 'supplement', 'priceSupplement'].includes(type)"
            label="其他附件"
            prop="otherUrl"
            class="width-all"
          >
            <UploadList
              v-model="form.otherUrl"
              :disabled="!['add', 'edit', 'opeAudit', 'highEdit'].includes(type)"
              ref="otherUrlRef"
            />
          </el-form-item>

          <template v-if="type === 'view' && form.dueRemark">
            <el-form-item label="交付备注" prop="dueRemark">
              <Input
                v-model="form.dueRemark"
                :rows="3"
                :disabled="true"
                type="textarea"
                placeholder="请输入交付备注"
              />
            </el-form-item>
          </template>
        </el-form>
      </div>

      <div class="fixed-dialog-footer">
        <el-button plain @click="goBackHasCache">返 回</el-button>
        <el-button
          v-if="
            ['opeAudit', 'add', 'edit', 'refund', 'supplement', 'priceSupplement'].includes(type)
          "
          :loading="isDraftLoadingSubmit"
          type="primary"
          plain
          @click="saveDraftForm"
          >保存草稿</el-button
        >
        <el-button
          v-if="
            ['add', 'edit', 'highEdit', 'refund', 'supplement', 'priceSupplement'].includes(type)
          "
          type="primary"
          :loading="isLoadingSubmit"
          @click="submitForm(1)"
          >提 交</el-button
        >

        <el-button
          v-if="
            ['opeAudit', 'dgmAudit', 'salesAudit', 'salesDirAudit', 'finAudit'].includes(type) &&
            !(form.projectType === 3 && type === 'opeAudit')
          "
          type="danger"
          plain
          @click="auditRefuseForm"
          >审核驳回</el-button
        >
        <el-button
          v-if="['opeAudit', 'dgmAudit', 'salesAudit', 'salesDirAudit', 'finAudit'].includes(type)"
          type="primary"
          @click="submitForm()"
          >审核通过</el-button
        >
      </div>
    </div>
    <template v-if="financiaAuditDialogVisible">
      <financiaAuditDialog
        v-model="financiaAuditDialogVisible"
        :data="financiaAuditDialogData"
        @onRefresh="goBack"
      />
    </template>

    <template v-if="importProjectGoodsDialogVisible">
      <importProjectGoodsDialog
        ref="importProjectGoodsRef"
        v-model="importProjectGoodsDialogVisible"
        @onSubmit="submitImportGoodsFileForm"
        :title="type == 'opeAudit' ? '采购导入' : '销售导入'"
      >
        <template v-if="type == 'opeAudit'" #tip
          >通过采购导出功能获取项目方案数据表格，在表格中补充商品数据后，上传该文件</template
        >
      </importProjectGoodsDialog>
    </template>

    <template v-if="refuseFormDialogVisible">
      <refuseFormDialog
        v-model="refuseFormDialogVisible"
        :data="refuseFormDialogData"
        :type="type"
        @onRefresh="goBack"
      />
    </template>
    <template v-if="projectOtherCostListDialogVisible">
      <addProjectOtherCostListDialog
        v-model="projectOtherCostListDialogVisible"
        :data="projectOtherCostListDialogData"
        :type="otherType"
        @onSubmit="onSubmitOtherCost"
        ref="addProjectOtherCostListDialogRef"
      />
    </template>
  </PageWrapLayout>
</template>

<script setup>
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validatorPhone, validateEmpty } = useCommonMixins()
import financiaAuditDialog from '@views/project/components/detail/financiaAuditDialog.vue'
import importProjectGoodsDialog from '@views/components/importFile.vue'
import addGiftCardFormItem from '@views/project/components/detail/addGiftCardFormItem.vue'
import addCoffeeCardFormItem from '@views/project/components/detail/addCoffeeCardFormItem.vue'
import addProjectOtherCostListDialog from '@views/project/components/detail/addProjectOtherCostListDialog.vue'
import refuseFormDialog from '@views/project/components/detail/refuseFormDialog.vue'
import addProjectSchemeDetailGoods from '@views/project/components/detail/addProjectSchemeDetailGoods.vue'
import { onCommonExport, calcGoodsPrice, generateUniqueId, getDefaultTime } from '@/utils'
import {
  flattenSchemeData,
  unflattenData,
  unflattenDataNew,
  sendTypeOptionsMapping,
  projectSettlementTypeOptions,
  settlementTypeOptions,
  projectSceneOptions,
  projectTypeOptions,
  businessTypeOptions,
  getOrder as getOrderData,
  saveProjectDraft,
  updateProjectDraft,
  updateCgProjectDraft,
  saveSubmit,
  updateSubmit,
  opeAuditPass,
  opeAuditRefuse,
  dgmAuditPass,
  salesAuditPass,
  salesDirAuditPass,
  highUpdateProject,
  needGoodsSalesImport,
  needGoodsOperateImport,
  getChargebackInfo,
  getSupplementInfo,
  getPriceSupplementInfo
} from '@/apis/project/order'
import { queryList } from '@/apis/system/discount'
import { querySalesManByName, queryCustomerByName } from '@/apis/project/customer'
import { queryPlatformByName } from '@/apis/project/platform'
import { queryAllCoffeeStoreList } from '@/apis/coffeemini/store'
import { computed, nextTick, ref, onActivated, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import useAuthStore from '@stores/useAuthStore'
const userStore = useAuthStore()
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { useRoute, useRouter } from 'vue-router'
import { cloneDeep } from 'lodash'
const options = { behavior: 'smooth', inline: 'center', inlineOffset: -150 }

defineOptions({
  name: 'ProjectDetail'
})

const route = useRoute()
const router = useRouter()
const addProjectSchemeDetailGoodsRef = ref()
const type = computed(() => route.query.type)

const initForm = {
  projectId: undefined,
  projectType: 0,
  settlementType: 0,
  discountRate: 100,
  paymentType: 0,
  paymentDays: 0,
  projectGoodsVOList: [],
  boxDataList: [],
  coffeeCardDTOList: [],
  schemeDTOList: [],
  otherCostDTOList: [],
  projectSalesMoney: 0,
  projectGoodsCostMoney: 0,
  projectOtherCostMoney: 0,
  projectTotalCostMoney: 0,
  projectGrossMargin: 0,
  timeFrame: '全天'
}
const onSelectSales = (val) => {
  form.value.salesId = val.userId
  form.value.salesName = val.showname
}
const form = ref(cloneDeep(initForm))
const formRef = ref({})
const isLoadingSubmit = ref(false)
const isDraftLoadingSubmit = ref(false)

const onSelectName = (val) => {
  form.value.customerId = val.customerId
  form.value.cusName = val.cusName
  form.value.contact = val.contact
  form.value.mobile = val.cusMobile
}

const onSelectPlatformName = (val) => {
  form.value.pid = val.pid
  form.value.platformName = val.platformName
}

const onSelectGoodsNoAndGoodsName = (val, index) => {

  form.value.coffeeCardDTOList[index] = {
    ...form.value.coffeeCardDTOList[index],
    mallGoodsId: val.mallGoodsId,
    goodsNoAndGoodsName: val.goodsNo?val.goodsNo + ' - ' + val.goodsName:'',
    cardCostPrice: val.oneCostPrice,
    cardShowPrice: val.mallGoodsPrice,
    cardSalesPrice: val.mallGoodsPrice
  }

  nextTick(() => {
    calcProjectGoodsCostMoneyByCoffeePrice()
  })
}

const rules = ref({
  projectName: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
  cusName: [
    {
      required: true,
      message: '请选择有效的客户名称',
      trigger: 'blur'
    }
  ],
  salesName: [
    {
      required: true,
      message: '请选择业务员',
      trigger: 'blur'
    }
  ],
  businessType: [{ required: true, message: '请选择业务类型', trigger: 'change' }],
  projectType: [{ required: true, message: '请选择项目类型', trigger: 'change' }],
  projectScene: [{ required: true, message: '请选择项目场景', trigger: 'change' }],
  settlementType: [{ required: true, message: '请选择客户结算方式', trigger: 'change' }],
  platformName: [
    {
      required: true,
      message: '请选择有效的平台名称',
      trigger: 'blur'
    }
  ],
  discountRate: [{ required: true, message: '折扣率不能为空', trigger: 'blur' }],
  paymentType: [{ required: true, message: '请选择项目付款方式', trigger: 'change' }],
  projectSalesMoney: [{ required: true, message: '项目销售金额不能为空', trigger: 'blur' }],
  expectDueTime: [{ required: true, message: '请选择期望交付时间', trigger: 'change' }],
  dueAddress: [{ required: true, message: '交付地址不能为空', trigger: 'blur' }]
})
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=收货信息表.xls'
const uploadDownloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=销售项目商品表示例.xls'

const goBack = () => {
  router.push({ path: '/project/order' })
}
const goBackHasCache = () => {
  router.push({ path: '/project/order', query: { cache: true } })
}

const initProjectTotalPrice = () => {
  form.value.projectSalesMoney = 0
  form.value.projectGoodsCostMoney = 0
  form.value.projectOtherCostMoney = 0
  form.value.projectTotalCostMoney = 0
  form.value.projectGrossMargin = 0
}

// 改变项目类型 在销售添加的时候变动
const changeBusinessType = (v) => {
  form.value.projectSalesMoney = 0
  form.value.projectTotalCostMoney = 0
  form.value.projectGrossMargin = 0
  form.value.projectOtherCostMoney = 0
  form.value.otherCostDTOList = []
  form.value.boxDataList = []
  form.value.coffeeCardDTOList = []
  form.value.schemeDTOList = []
  onUpdateSchemeDTOList()
  initProjectTotalPrice()
}
//上海咖啡 计算项目商品总成本价和申报金额
const calcProjectGoodsCostMoneyByCoffeePrice = () => {
  initProjectTotalPrice()

  if (form.value.coffeeCardDTOList?.length > 0) {
    form.value.coffeeCardDTOList.forEach((item) => {
      if (item.cardNum && item.cardSalesPrice) {
        // 计算销售金额，放大100倍避免浮动精度问题
        form.value.projectSalesMoney =
          form.value.projectSalesMoney + item.cardSalesPrice * 100 * item.cardNum
      }

      // 计算商品成本价，放大100倍避免浮动精度问题
      if (item.cardNum && item.cardCostPrice) {
        form.value.projectGoodsCostMoney =
          form.value.projectGoodsCostMoney + item.cardCostPrice * 100 * item.cardNum
      }
    })
  }

  // 计算完之后，再将结果缩小并保留两位小数
  form.value.projectSalesMoney = parseFloat((form.value.projectSalesMoney / 100).toFixed(2))
  form.value.projectGoodsCostMoney = parseFloat((form.value.projectGoodsCostMoney / 100).toFixed(2))

  calcProjectTotalCostMoneyAndProjectGrossMargin()
}

// 上海咖啡计算单份卡券成本价
const calcCoffeeCardPrice = (index) => {
  const coffeeCard = form.value.coffeeCardDTOList[index]

  if (coffeeCard?.cardType === 1) {
    // 放大为整数进行运算，避免精度丢失
    const costPrice = coffeeCard.cardShowPrice * 100 * discountData.value?.coffeeCardCostRate

    // 计算完后缩小回小数并保留两位小数
    coffeeCard.cardCostPrice = parseFloat((costPrice / 100).toFixed(2))
  }
}

// 输入咖啡卡券面值
const onInputCoffeeCardShowPrice = (index, item) => {
  calcCoffeeCardPrice(index)
  nextTick(() => {
    calcProjectGoodsCostMoneyByCoffeePrice()
  })
}
// 计算项目销售金额
const calcProjectSalesMoneyTotal = () => {
  form.value.projectSalesMoney = 0

  // 根据不同的业务类型，调用对应的处理函数
  if ([0, 1].includes(form.value.businessType) && form.value.boxDataList?.length > 0) {
    calcProjectGoodsCostMoneyByGiftPrice()
    return
  }
  if ([4].includes(form.value.businessType) && form.value.coffeeCardDTOList?.length > 0) {
    calcProjectGoodsCostMoneyByCoffeePrice()
    return
  }

  // 扁平化 schemeDTOList 并进行处理
  const schemeDTOListArray = unflattenData(form.value.schemeDTOList)
  console.log('>>schemeDTOListArray', schemeDTOListArray)

  // 使用整数化运算避免精度问题
  const scaleFactor = 100 // 放大系数，避免浮动精度

  const projectSalesMoney = schemeDTOListArray.reduce((sum, item) => {
    const itemSalesMoney = item.schemeNum * item.schemeSalesPrice * scaleFactor
    return sum + itemSalesMoney
  }, 0)

  // 缩小回小数并保留两位小数，确保是数值类型
  form.value.projectSalesMoney = parseFloat((projectSalesMoney / scaleFactor).toFixed(2))
}

// 礼券两个定制型 单张礼券名义成本价取项目商品单份方案成本价（折扣后）最大值
const calcBoxNominalCostPrice = () => {
  if ([0, 1].includes(form.value.businessType) && form.value.boxDataList?.length > 0) {
    form.value.boxDataList = form.value.boxDataList.map((item, index) => {
      const _projectNeedGoodSchemeCostPrice = form.value.schemeDTOList
        .filter((key) => key.schemeCostPrice > 0 && key?.boxNo === item?.boxNo)
        .map((item) => item.schemeCostPrice)

      let _costPrice

      if ([1, 2, 3].includes(item?.boxType)) {
        if ([1, 2].includes(item?.boxType)) {
          _costPrice = item.boxShowPrice * discountData.value?.boxCardCostRate
        }
        if ([3].includes(item?.boxType) && _projectNeedGoodSchemeCostPrice.length > 0) {
          _costPrice = Math.max(..._projectNeedGoodSchemeCostPrice)
        }

        if (_costPrice) {
          // 保证结果是数值类型
          item.boxNominalCostPrice = parseFloat(_costPrice.toFixed(2))
        }
      }

      return item
    })
  }
}

// 计算礼券项目商品总成本和项目销售金额
const calcProjectGoodsCostMoneyByGiftPrice = () => {
  const _boxDataList = form.value.boxDataList.filter(
    (item) => item.boxNum > 0 && item.boxSalesPrice > 0
  )
  const _boxDataList2 = form.value.boxDataList.filter(
    (item) => item.boxNum > 0 && item.boxNominalCostPrice > 0
  )

  // 如果 _boxDataList 非空，则计算项目销售金额
  if (_boxDataList.length > 0) {
    const scaleFactor = 100 // 放大系数，避免精度丢失
    let projectSalesMoney = _boxDataList.reduce(
      (sum, item) => sum + item.boxNum * item.boxSalesPrice * scaleFactor,
      0
    )
    form.value.projectSalesMoney = parseFloat((projectSalesMoney / scaleFactor).toFixed(2))
  }

  // 如果 _boxDataList2 非空，则计算项目商品成本
  if (_boxDataList2.length > 0) {
    const scaleFactor = 100 // 放大系数，避免精度丢失
    let projectCostPrice = _boxDataList2.reduce(
      (sum, item) => sum + item.boxNum * item.boxNominalCostPrice * scaleFactor,
      0
    )
    form.value.projectGoodsCostMoney = parseFloat((projectCostPrice / scaleFactor).toFixed(2))
  }
}

const onUpdateSchemeDTOList = () => {
  nextTick(() => {
    addProjectSchemeDetailGoodsRef.value?.setDefaultValue(form.value.schemeDTOList)
  })
}
//礼券类型的 礼券面值联动相同礼券ID的方案商品价格(商城商品显示价格)
const setProjectSchemeSalesPrice = () => {
  form.value.schemeDTOList = form.value.schemeDTOList.map((item) => {
    const _filter =
      Array.isArray(form.value.boxDataList) &&
      form.value.boxDataList.find((giftItem) => giftItem?.boxNo == item?.boxNo)
    if (_filter && _filter.boxShowPrice) {
      item.schemeSalesPrice = _filter.boxShowPrice
    }

    return item
  })
  onUpdateSchemeDTOList()
}

// 切换是否登记卡券信息
const onChangeRegistrationInfoSwitch = (val, index) => {
  if (val === 1) {
    form.value.boxDataList[index].inquiryDTOList = []
    form.value.boxDataList[index].inquiryStatus = val
  }
}
// 登记卡券信息成功回调
const onSubmitBookingForm = (formData, index) => {
  form.value.boxDataList[index].inquiryDTOList = formData
}
const onChangeDialogInfoSwitch = (val, index) => {
  if (val === 1) {
    form.value.boxDataList[index].homeHintContent = ''
    form.value.boxDataList[index].homeHintStatus = val
  }
}
const onSubmitDialogForm = (formData, index) => {
  form.value.boxDataList[index].homeHintContent = formData.homeScreenContent
}

const changeCardType = () => {
  form.value.projectSalesMoney = 0
  form.value.projectGoodsCostMoney = 0
  form.value.projectGrossMargin = 0
  form.value.projectTotalCostMoney = 0
}

const projectOtherCostListDialogData = ref()
const otherType = ref()
const projectOtherCostListDialogVisible = ref(false)
const addProjectOtherCostListDialogRef = ref()

/** 获取项目其他成本价按钮操作 */
const handleProjectOtherCost = (operationType) => {
  otherType.value = operationType
  projectOtherCostListDialogData.value = {
    list: form.value.otherCostDTOList || [],
    projectName: form.value.projectName
  }
  projectOtherCostListDialogVisible.value = true
}

const onSubmitOtherCost = (v) => {
  addProjectOtherCostListDialogRef.value?.setLoading(false)
  addProjectOtherCostListDialogRef.value?.close()

  form.value.otherCostDTOList = v
  nextTick(() => {
    otherCostCalcMoneyTotal()
  })
}

// 计算项目总成本价
const otherCostCalcMoneyTotal = () => {
  form.value.projectOtherCostMoney = 0
  form.value.otherCostDTOList.forEach((item, index) => {
    if (item.costPrice) {
      form.value.projectOtherCostMoney =
        parseFloat(form.value.projectOtherCostMoney) + parseFloat(item.costPrice)
    }
  })
  calcProjectTotalCostMoneyAndProjectGrossMargin()
}

// 计算单份方案成本价(折扣后)
const calcSchemeCostPrice = () => {
  const scaleFactor = 100 // 放大系数，避免精度丢失
  const schemeDTOListArray = unflattenData(form.value.schemeDTOList)

  form.value.schemeDTOList.forEach((key, index) => {
    const _current = schemeDTOListArray.find((item) => item.projectSchemeId === key.projectSchemeId)

    const _cost = _current?_current.goodsDTOList
      .filter((item) => item.goodsNum > 0)
      .reduce(
        (sum, item) =>
          sum + item.goodsNum * item[sendTypeOptionsMapping.get(item.sendType)?.cost] * scaleFactor,
        0
      ):0
    if (_cost > 0) {
      form.value.schemeDTOList[index].schemeCostPrice = parseFloat((_cost / scaleFactor).toFixed(2))
    }
  })

  onUpdateSchemeDTOList()
}

// 计算每个方案子商品项目成本价
const calcSchemeGoodsPrice = () => {
  form.value.schemeDTOList.forEach((item, index) => {
    const price = item[sendTypeOptionsMapping.get(item.sendType)?.spu]
    const currentGoodsObj = sendTypeOptionsMapping.get(item.sendType)
    const currentGoodsRow = form.value.schemeDTOList[index] || {}

    const value = calcGoodsPrice(price, undefined, currentGoodsRow.spuTaxValue)

    currentGoodsRow[currentGoodsObj?.cost] = value
  })

  onUpdateSchemeDTOList()
}

const getSchemeSalesPriceDisabled = (current) => {
  const _filter =
    Array.isArray(form.value.boxDataList) &&
    form.value.boxDataList.find((giftItem) => giftItem?.boxNo == current?.boxNo)
  if (_filter && _filter.boxShowPrice) {
    current.schemeSalesPriceDisabled = true
    return
  }
  current.schemeSalesPriceDisabled = false
}
// 计算项目成本价和项目毛利率
const calcProjectTotalCostMoneyAndProjectGrossMargin = () => {
  // 毛利率 = （申报金额-成本价）/申报金额
  if (
    form.value.projectSalesMoney == 0 &&
    form.value.projectGoodsCostMoney == 0 &&
    form.value.projectOtherCostMoney == 0
  ) {
    form.value.projectGrossMargin = 0
    form.value.projectTotalCostMoney = 0
    return
  }


  const scaleFactor = 100 // 放大系数，避免精度丢失
  const projectSalesMoney = Number(form.value.projectSalesMoney) * scaleFactor
  const projectGoodsCostMoney = Number(form.value.projectGoodsCostMoney) * scaleFactor
  const projectOtherCostMoney = Number(form.value.projectOtherCostMoney) * scaleFactor

  if (form.value.projectType === 1) {
    form.value.projectTotalCostMoney = Math.abs(
      (projectOtherCostMoney - projectGoodsCostMoney) / scaleFactor
    ).toFixed(2)
  } else {
    form.value.projectTotalCostMoney = (
      (projectGoodsCostMoney + projectOtherCostMoney) /
      scaleFactor
    ).toFixed(2)
  }

  if (form.value.projectSalesMoney > 0 && form.value.projectTotalCostMoney > 0) {
    form.value.projectGrossMargin = (
      (projectSalesMoney / scaleFactor - form.value.projectTotalCostMoney) /
      (projectSalesMoney / scaleFactor)
    ).toFixed(2)
  }
}

//  计算项目商品成本价，项目总成本价，和毛利率
const calcProjectGoodsCostMoneyTotal = () => {
  if ([0, 1].includes(form.value.businessType)) {
    calcProjectGoodsCostMoneyByGiftPrice()
  } else if (form.value.businessType === 4) {
    calcProjectGoodsCostMoneyByCoffeePrice()
  } else if (form.value.schemeDTOList?.length > 0) {
    const schemeDTOListArray = unflattenData(form.value.schemeDTOList)

    const scaleFactor = 100 // 放大系数，避免精度丢失
    const projectGoodsCostMoney = schemeDTOListArray
      .filter((item) => item.goodsDTOList?.length > 0)
      .reduce((sum, item) => sum + item.schemeNum * item.schemeCostPrice * scaleFactor, 0)

    console.log('>>> projectGoodsCostMoney', schemeDTOListArray, projectGoodsCostMoney)
    form.value.projectGoodsCostMoney = (projectGoodsCostMoney / scaleFactor).toFixed(2) // 保留两位小数并确保结果为字符串
  } else if (form.value.schemeDTOList?.length === 0) {
    form.value.projectGoodsCostMoney = 0
  }

  nextTick(() => {
    calcProjectTotalCostMoneyAndProjectGrossMargin()
  })
}

// 销售添加方案 0 代发 1集采 线上项目只能是代发0  线下项目默认是集采
const addProjectGoodsSingle = () => {
  const originSchemeDTOList = form.value.schemeDTOList
  form.value.schemeDTOList = originSchemeDTOList.concat({
    boxNo: form.value.boxDataList.length === 1 ? form.value.boxDataList[0].boxNo : '',
    projectSchemeId: generateUniqueId(),
    schemeNum: 0,
    schemeSalesPrice: 0,
    schemeCostPrice: 0,
    sendType: form.value.businessType === 2 ? 1 : 0,
    schemeIndex:
      originSchemeDTOList.length === 0
        ? 1
        : originSchemeDTOList[originSchemeDTOList.length - 1]?.schemeIndex + 1
  })

  onUpdateSchemeDTOList()
  nextTick(() => {
    setProjectSchemeSalesPrice()
  })
}

const importProjectGoodsDialogVisible = ref(false)
const importProjectGoodsRef = ref()
/** 项目商品销售导入按钮操作 */
const handleSalesImport = () => {
  importProjectGoodsDialogVisible.value = true
}

const submitImportGoodsFileForm = (file) => {
  const type = route.query.type

  const formData = new FormData()
  formData.append('businessType', form.value.businessType)
  formData.append('file', file)
  if (type == 'opeAudit') {
    formData.append('projectId', form.value.projectId)
    needGoodsOperateImport(formData).then((response) => {
      if (response.resCode === '200') {
        const _schemeDTOList = (response.data.initGoodsList || []).map((item, index) => ({
          ...item,
          schemeIndex: index + 1
        }))
        form.value.schemeDTOList = _schemeDTOList
        importProjectGoodsRef.value?.setLoading(false)
        importProjectGoodsRef.value?.close()
        onUpdateSchemeDTOList()
        calcSchemeCostPrice()
        calcBoxNominalCostPrice()
        calcProjectGoodsCostMoneyTotal()
      }
    })
  } else {
    needGoodsSalesImport(formData).then((response) => {
      if (response.resCode === '200') {
        const _schemeDTOList = (form.value.schemeDTOList || []).concat(
          response.data.schemeDTOList.map((item, index) => ({
            ...item,
            schemeIndex: (form.value.schemeDTOList || []).length + index + 1,
            projectSchemeId: generateUniqueId()
          }))
        )
        form.value.schemeDTOList = _schemeDTOList
        importProjectGoodsRef.value?.setLoading(false)
        importProjectGoodsRef.value?.close()
        onUpdateSchemeDTOList()
        calcProjectSalesMoneyTotal()
      }
    })
  }
}
/** 采购导出按钮操作 */
const exportLoading = ref(false)
const handleExport = () => {
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams: {
      projectId: form.value.projectId
    },
    url: '/admin/project/needGoods/operateExport',
    confirmTitle: '是否确认导出项目商品数据?',
    downloadTitle: '采购项目商品表'
  })
}

/** 获取商品详情 */
const salesUrlRef = ref()
const operateUrlRef = ref()
const otherUrlRef = ref()
const addressUrlRef = ref()
const addGiftCardFormItemRef = ref()
const addCoffeeCardFormItemRef = ref()

const getDetail = (newProjectId) => {
  const type = route.query.type
  const projectId = newProjectId || route.query.projectId
  let func = getOrderData
  if (type == 'refund' && !newProjectId) {
    func = getChargebackInfo
  } else if (type == 'supplement' && !newProjectId) {
    func = getSupplementInfo
  } else if (type == 'priceSupplement' && !newProjectId) {
    func = getPriceSupplementInfo
  }
  if (projectId) {
    func(projectId).then((response) => {
      const data = response.data.projectVO ? response.data.projectVO : response.data

      form.value = { ...data }
      // 计算单张礼券名义成本价
      calcBoxNominalCostPrice()
      // 初始化图片
      if (data.salesUrl) {
        const salesUrl = data.salesUrl.split(',')
        salesUrlRef.value?.setFileList(salesUrl.map((item) => ({ fileUrl: item })))
      }
      if (data.operateUrl) {
        const operateUrl = data.operateUrl.split(',')
        operateUrlRef.value?.setFileList(operateUrl.map((item) => ({ fileUrl: item })))
      }
      if (data.otherUrl) {
        const otherUrlArr = data.otherUrl.split(',')
        otherUrlRef.value?.setFileList(otherUrlArr.map((item) => ({ fileUrl: item })))
      }
      if (data.addressUrl) {
        const addressUrl = data.addressUrl.split(',')
        addressUrlRef.value?.setFileList(addressUrl.map((item) => ({ fileUrl: item })))
      }
      addGiftCardFormItemRef.value?.setDefaultValue(data.boxDataList || [])
      addCoffeeCardFormItemRef.value?.setDefaultValue(data.coffeeCardDTOList || [])
      if (!data.boxDataList?.length) {
        form.value.boxDataList = []
      }
      if (!data.coffeeCardDTOList?.length) {
        form.value.coffeeCardDTOList = []
      }
      if (data.projectOtherCostMoney === null) {
        form.value.projectOtherCostMoney = 0
      }

      if (Array.isArray(data.schemeDTOList) && data.schemeDTOList.length > 0) {
        const arraylist = data.schemeDTOList.map((row, index) => {
          row.schemeIndex = index + 1
          return row
        })
        form.value.schemeDTOList = flattenSchemeData(arraylist, data.businessType === 2 ? 1 : 0)
        onUpdateSchemeDTOList()
      }
    })
  }
}

/** 编辑草稿按钮 */
const saveDraftForm = () => {
  const type = route.query.type
  isDraftLoadingSubmit.value = true
  let func
  if (['opeAudit'].includes(type)) {
    func = updateCgProjectDraft
  } else if (form.value.projectId) {
    func = updateProjectDraft
  } else {
    func = saveProjectDraft
  }
  const formData = beforeSubmitFormat(false)
  if (!formData) {
    isDraftLoadingSubmit.value = false
    return
  }
  func(formData).then((response) => {
    isDraftLoadingSubmit.value = false
    if (response.resCode === '200') {
      ElMessage.success('保存草稿成功')
      if (response.data && response.data.projectId) {
        form.value.projectId = response.data.projectId
      }
      nextTick(() => {
        getDetail(form.value.projectId)
      })
    }
  })
}

const validateCardDiscountRateList = (arg) => {
  const { keyName, keyId, faceId, priceId } = arg || {}
  const errArr = []
  form.value[keyId].forEach((item, index) => {
    let rate = (((+item[priceId] / +item[faceId]) * 100) / 1000) * 1000

    console.log('折扣率', Math.round(rate), Math.round(form.value.discountRate))
    if (Math.round(rate) !== Math.round(form.value.discountRate)) {
      errArr.push({
        index,
        discountRate: rate,
        errMsg: `第${index + 1}条${keyName}折扣率*${keyName}面值与${keyName}售价不匹配`
      })
    }
  })
  if (errArr.length > 0) {
    ElMessage.error(errArr.map((item) => item.errMsg).join('；'))
    return true
  }

  return false
}
const financiaAuditDialogVisible = ref(false)
const financiaAuditDialogData = ref()

/** 提交按钮 */
const submitForm = (loadingType) => {
  const type = route.query.type
  if (
    !['add', 'edit', 'highEdit', 'refund', 'supplement', 'priceSupplement', 'opeAudit'].includes(
      type
    )
  ) {
    onSubmit(loadingType)
    return
  }

  formRef.value.validate((valid) => {
    if (valid) {
      onSubmit(loadingType)
    }
  })
}

const beforeSubmitFormat = (needValidate) => {
  const type = route.query.type
  const { schemeDTOList = [], ...formData } = form.value
  if (formData.projectType !== 3 && needValidate) {
    if (
      [2, 7].includes(formData.businessType) ||
      (formData.boxDataList.length &&
        formData.boxDataList.some((group) => [3, 4].includes(group.boxType)))
    ) {
      if (!Array.isArray(schemeDTOList) || schemeDTOList.length === 0) {
        ElMessage.error('请填写项目商品数据')
        return
      }

      if (type === 'opeAudit' && schemeDTOList.some((item) => !item.goodsId)) {
        ElMessage.error('请添加项目商品数据')
        return
      }
    }
  }
  if (Array.isArray(schemeDTOList) && schemeDTOList.length > 0) {
    if (Array.isArray(schemeDTOList)) {
      formData.schemeDTOList =unflattenDataNew(unflattenData(schemeDTOList))
    }
  } else {
    formData.schemeDTOList = []
  }
console.log(">>> schemeDTOList",unflattenData(schemeDTOList),formData.schemeDTOList)

  ;['addressUrl', 'operateUrl', 'otherUrl', 'salesUrl'].forEach((item) => {
    console.log('附件', item, form.value[item])
    if (form.value[item] && Array.isArray(form.value[item])) {
      formData[item] = form.value[item].map((item) => item?.fileUrl).join(',')
    }
  })

  if (!needValidate) return formData

  if (!form.value.boxDataList?.length && [0].includes(form.value.businessType)) {
    ElMessage.error('请填写礼券数据')
    return
  }
  // 验证礼券数据和折扣率的准确性
  if (
    form.value.boxDataList?.length > 0 &&
    [0, 1].includes(form.value.businessType) &&
    validateCardDiscountRateList({
      keyName: '礼券',
      keyId: 'boxDataList',
      faceId: 'boxShowPrice',
      priceId: 'boxSalesPrice'
    })
  ) {
    return
  }

  if (!form.value.coffeeCardDTOList?.length && [4].includes(form.value.businessType)) {
    ElMessage.error('请填写卡券数据')
    return
  }
  // 验证卡券数据和折扣率的准确性
  if (
    form.value.coffeeCardDTOList?.length > 0 &&
    [4].includes(form.value.businessType) &&
    validateCardDiscountRateList({
      keyName: '卡券',
      keyId: 'coffeeCardDTOList',
      faceId: 'cardShowPrice',
      priceId: 'cardSalesPrice'
    })
  ) {
    return
  }

  return formData
}

const onSubmit = (loadingType) => {
  const type = route.query.type
  if (loadingType === 1) {
    isLoadingSubmit.value = true
  }

  new Promise((resolve, reject) => {
    const formData = beforeSubmitFormat(form.value.projectType === 3 ? false : true)

    if (!formData) {
      resolve(true)
      return
    }
    const defaultMsg = '审核成功'
    const obj = {
      opeAudit: {
        api: opeAuditPass
      },
      dgmAudit: {
        api: dgmAuditPass
      },
      salesAudit: {
        api: salesAuditPass
      },
      salesDirAudit: {
        api: salesDirAuditPass
      },
      highEdit: {
        api: highUpdateProject,
        msg: '修改成功'
      }
    }
    if (['opeAudit', 'dgmAudit', 'salesAudit', 'salesDirAudit'].includes(type)) {
      ElMessageBox.prompt('', '审核', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPlaceholder: '请输入审核备注',
        inputType: 'textarea'
      }).then(({ value }) => {
        formData.auditRemark = value
        obj[type].api(formData).then((response) => {
          resolve(true)
          if (response.resCode === '200') {
            ElMessage.success(defaultMsg)
            goBack()
          }
        })
      })
    } else if (type === 'finAudit') {
      financiaAuditDialogVisible.value = true
      financiaAuditDialogData.value = {
        projectId: formData.projectId
      }
    } else if (['gmoLook', 'highEdit'].includes(type)) {
      obj[type].api(formData).then((response) => {
        resolve(true)
        if (response.resCode === '200') {
          ElMessage.success(obj[type]?.msg)
          goBack()
        }
      })
    } else if (!formData.projectId) {
      saveSubmit(formData).then((response) => {
        resolve(true)
        if (response.resCode === '200') {
          ElMessage.success('新增成功')
          goBack()
        }
      })
    } else {
      updateSubmit(formData).then((response) => {
        resolve(true)
        if (response.resCode === '200') {
          ElMessage.success('修改成功')
          goBack()
        }
      })
    }
  }).then(() => {
    if (loadingType === 1) {
      isLoadingSubmit.value = false
    }
  })
}

const refuseFormDialogVisible = ref(false)
const refuseFormDialogData = ref()
/** 审核驳回按钮操作 */
const auditRefuseForm = () => {
  const type = route.query.type
  if (type === 'opeAudit') {
    ElMessageBox.prompt('', '审核驳回', {
      confirmButtonText: '提交',
      cancelButtonText: '取消',
      inputPlaceholder: '请输入审核驳回理由',
      inputType: 'textarea'
    }).then(({ value }) => {
      const data = {
        projectId: form.value.projectId,
        auditRemark: value
      }
      opeAuditRefuse(data).then((response) => {
        if (response.resCode === '200') {
          ElMessage.success('驳回成功')
          goBack()
        }
      })
    })
  } else {
    refuseFormDialogData.value = {
      projectId: form.value.projectId,
      projectType: form.value.projectType,
      projectStatus: form.value.projectStatus,
      businessType: form.value.businessType
    }
    refuseFormDialogVisible.value = true
  }
}

const storeOptions = ref([])
const getStoreOptions = () => {
  queryAllCoffeeStoreList({
    pageNum: 1,
    pageSize: 100
  }).then((response) => {
    storeOptions.value = response.data.storeList.map((item) => ({
      label: item.storeName,
      value: item.storeId
    }))
  })
}
const discountData = ref({
  boxCardCostRate: 0.5,
  coffeeCardCostRate: 0.6
})
const getDiscountData = () => {
  queryList({
    pageNum: 1,
    pageSize: 100
  }).then((response) => {
    const discountMapping = new Map(
      (response.data || []).map((item) => [item.dataScene, item.dataValue])
    )
    discountData.value.boxCardCostRate = discountMapping.get(1)
    discountData.value.coffeeCardCostRate = discountMapping.get(2)
  })
}
// 重置
const resetForm = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  addGiftCardFormItemRef.value?.setDefaultValue([])
  addCoffeeCardFormItemRef.value?.setDefaultValue([])
  otherUrlRef.value?.setFileList(undefined)
  salesUrlRef.value?.setFileList(undefined)
  operateUrlRef.value?.setFileList(undefined)
  addressUrlRef.value?.setFileList(undefined)
  form.value.schemeDTOList = []
  onUpdateSchemeDTOList()
  form.value = cloneDeep(initForm)
}
const isDisabled = ref(false)
const init = () => {
  const type = route.query.type

  if (['add', 'edit', 'highEdit', 'refund', 'supplement'].includes(type)) {
    isDisabled.value = false
  } else {
    isDisabled.value = true
  }
  if (!route.query.cache) {
    resetForm()
  }
  if (route.query.type !== 'add' && !route.query.cache) {
    getDetail()
  }

  if (type === 'add' && !form.value.salesName) {
    form.value.salesName = userStore.user?.showname
    form.value.salesId = userStore.user?.userId || -1
  }
}
onActivated(() => {
  init()
})
onMounted(() => {
  getDiscountData()
  getStoreOptions()
})
</script>

<style lang="scss">
.projectRefund {
  .el-input__inner {
    padding-left: 12px;
  }
}

.redInput {
  .el-input__inner {
    color: #f56c6c !important;
  }

  .el-input.is-disabled {
    .el-input__inner {
      color: #f56c6c !important;
    }
  }
}

.greenInput {
  .el-input__inner {
    color: #67c23a !important;
  }

  .el-input.is-disabled {
    .el-input__inner {
      color: #67c23a !important;
    }
  }
}

.line-small .el-form-item__label {
  line-height: 1.5;
}
</style>
<style lang="scss" scoped>
.page-detail {
  min-height: 700px;
  .my-form {
    background-color: #fff;
    padding: 0 24px 24px 0;
    display: flex;
    flex-wrap: wrap;

    > .el-form-item {
      width: 25%;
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

.project_data_info {
  display: flex;

  li {
    width: 20%;
    margin: 20px 0;
    text-align: center;
    position: relative;

    &::after {
      display: inline-block;
      content: '';
      width: 1px;
      height: 80px;
      background: #dadada;
      position: absolute;
      top: 0;
      right: 0;
    }

    p {
      font-size: 16px;
      color: #999999;
      line-height: 16px;
      margin-bottom: 20px;
    }

    .card-panel-num {
      font-size: 34px;
      font-weight: bold;
      line-height: 34px;
      color: #333333;
    }

    &:last-child {
      &::after {
        display: none;
      }
    }
  }
}

.project_data_info1 {
  li {
    width: 33.3%;
  }
}

.desc {
  color: #333;
  font-size: 12px;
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
.split {
  position: absolute;
  left: 15px;
  z-index: 10;
}

.relative {
  position: relative;
}
.ell {
  width: 210px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
<style lang="scss">
.page-project .my-form {
  .project-cost-price {
    position: relative;
    .el-form-item__label {
      line-height: 1 !important;
      text-align: right;
    }
  }
  .flex-item-content .el-form-item__content {
    display: flex !important;
    flex-wrap: nowrap;
    align-items: center;
  }
}

@media screen and (min-width: 1400px) and (max-width: 1600px) {
  .page-project .my-form > .el-form-item {
    width: 33% !important;
  }
}

@media screen and (max-width: 1400px) {
  .page-project .my-form > .el-form-item {
    width: 50% !important;
  }
}
</style>
