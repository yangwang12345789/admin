<template>
  <el-dialog
    :align-center="true"
    title="多个项目商品变更"
    :model-value="modelValue"
    width="1400px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="150px">
      <el-form-item label="项目名称" prop="projectName">
        <Input v-model="form.projectName" placeholder="请输入项目名称" :disabled="true" />
      </el-form-item>

      <el-form-item label="项目编号" prop="projectNo">
        <Input v-model="form.projectNo" placeholder="请输入项目编号" :disabled="true" />
      </el-form-item>

      <el-divider content-position="center">当前项目商品信息</el-divider>

      <el-table
        :data="form.beforeChangeProjectNeedGoodsList"
        :scrollbar-always-on="true"
        :border="true"
        max-height="760"
        class="project_goods_list_wrap"
      >
        <el-table-column
          v-if="[0, 3].includes(form.businessType)"
          key="boxNo3"
          prop="boxNo"
          label="礼券ID"
          align="center"
          width="125"
        />
        <el-table-column v-else key="boxNo4" type="index" width="40" />
        <el-table-column label="方案名称" align="center" width="140">
          <template #default="scope">
            <p style="white-space: pre-wrap">{{ scope.row.needParcelName }}</p>
          </template>
        </el-table-column>
        <el-table-column label="方案明细" align="center" width="260">
          <template #default="scope">
            <Input v-model="scope.row.schemeDetail" type="textarea" :rows="3" :disabled="true" />
          </template>
        </el-table-column>
        <el-table-column label="方案数量" align="center" width="80">
          <template #default="scope">
            <span>{{ [0, 3].includes(form.businessType) ? '-' : scope.row.needGoodsNum }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="needGoodsPrice"
          :label="
            [0, 3].includes(form.businessType)
              ? '方案商品价格(商城商品显示价格)'
              : '单份方案售价(折扣后)'
          "
          align="center"
          width="80"
        />
        <el-table-column
          prop="schemeCostPrice"
          label="单份方案成本价(折扣后)"
          align="center"
          width="90"
        />
        <el-table-column label="销售备注" align="center" width="140">
          <template #default="scope">
            <p style="white-space: pre-wrap">{{ scope.row.salesRemark }}</p>
          </template>
        </el-table-column>
        <el-table-column
          prop="goodsSerialNumber"
          label="方案明细序列号"
          align="center"
          width="120"
        />
        <el-table-column prop="goodsNo" label="商品编码" align="center" width="120" />
        <el-table-column prop="goodsName" label="商品库商品" align="center" width="180" />
        <el-table-column prop="goodsNum" label="单份数量" align="center" width="80" />
        <el-table-column
          v-if="[1, 2].includes(form.businessType)"
          key="groupBuyingPrice2"
          label="单份集采结算价(转换前,不含运)"
          align="center"
          width="100"
        >
          <template #default="scope">
            <div
              :class="{
                redInput:
                  Number(scope.row.groupBuyingPrice) > Number(scope.row.spuGroupBuyingPrice),
                greenInput:
                  Number(scope.row.groupBuyingPrice) < Number(scope.row.spuGroupBuyingPrice),
                '': Number(scope.row.groupBuyingPrice) == Number(scope.row.spuGroupBuyingPrice)
              }"
            >
              {{ scope.row.groupBuyingPrice }}
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="[1, 2].includes(form.businessType)"
          key="groupCostPrice2"
          prop="groupCostPrice"
          label="单份集采成本价(转换后)"
          align="center"
          width="100"
        />
        <el-table-column
          v-if="[0, 3, 6].includes(form.businessType)"
          key="goodsInPrice2"
          prop="goodsInPrice"
          label="单份一件代发结算价(转换前)"
          align="center"
          width="80"
        >
          <template #default="scope">
            <div
              :class="{
                redInput: Number(scope.row.goodsInPrice) > Number(scope.row.spuGoodsInprice),
                greenInput: Number(scope.row.goodsInPrice) < Number(scope.row.spuGoodsInprice),
                '': Number(scope.row.goodsInPrice) == Number(scope.row.spuGoodsInprice)
              }"
            >
              {{ scope.row.goodsInPrice }}
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="[0, 3, 6].includes(form.businessType)"
          key="costPrice2"
          prop="costPrice"
          label="单份一件代发成本价(转换后)"
          align="center"
          width="80"
        />
        <el-table-column prop="goodsTaxPoint" label="税点" align="center" width="55" />
        <el-table-column prop="supName" label="供应商" align="center" width="160">
          <template #default="scope">
            <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="cgName" label="采购员" align="center" width="80" />
        <el-table-column label="发货内容" align="center" width="200">
          <template #default="scope">
            <p class="remark" @click="handleGoodsRemark(scope.row.goodsRemark, '发货内容')">
              {{ scope.row.goodsRemark }}
            </p>
          </template>
        </el-table-column>
        <el-table-column label="采购备注" align="center" width="160">
          <template #default="scope">
            <p style="white-space: pre-wrap">{{ scope.row.remark }}</p>
          </template>
        </el-table-column>
      </el-table>

      <el-divider content-position="center">申请变更项目商品信息</el-divider>

      <el-table
        :data="form.afterChangeProjectNeedGoodsList"
        :scrollbar-always-on="true"
        :border="true"
        max-height="760"
        class="project_goods_list_wrap"
      >
        <el-table-column
          v-if="[0, 3].includes(form.businessType)"
          key="boxNo5"
          prop="boxNo"
          label="礼券ID"
          align="center"
          width="125"
        />
        <el-table-column v-else key="boxNo6" type="index" width="40" />
        <el-table-column label="方案名称" align="center" width="140">
          <template #default="scope">
            <p style="white-space: pre-wrap">{{ scope.row.needParcelName }}</p>
          </template>
        </el-table-column>
        <el-table-column label="方案明细" align="center" width="260">
          <template #default="scope">
            <Input v-model="scope.row.schemeDetail" type="textarea" :rows="3" :disabled="true" />
          </template>
        </el-table-column>
        <el-table-column label="方案数量" align="center" width="80">
          <template #default="scope">
            <span>{{ [0, 3].includes(form.businessType) ? '-' : scope.row.needGoodsNum }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="needGoodsPrice"
          :label="
            [0, 3].includes(form.businessType)
              ? '方案商品价格(商城商品显示价格)'
              : '单份方案售价(折扣后)'
          "
          align="center"
          width="80"
        />
        <el-table-column
          prop="schemeCostPrice"
          label="单份方案成本价(折扣后)"
          align="center"
          width="90"
        />
        <el-table-column label="销售备注" align="center" width="140">
          <template #default="scope">
            <p style="white-space: pre-wrap">{{ scope.row.salesRemark }}</p>
          </template>
        </el-table-column>
        <el-table-column label="方案明细序列号" align="center" width="120">
          <template #default="scope">
            <Input
              v-model="scope.row.goodsSerialNumber"
              type="textarea"
              :autosize="true"
              resize="none"
              :showWordLimit="false"
            />
          </template>
        </el-table-column>
        <el-table-column prop="goodsNo" label="商品编码" align="center" width="130">
          <template #default="scope">
            <p>{{ scope.row.goodsNo }}</p>
            <div v-show="changeGoodsType !== 'view'">
              <el-button
                circle
                size="small"
                type="primary"
                icon="editPen"
                title="编辑"
                @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeEdit')"
              />
              <el-button
                circle
                size="small"
                type="warning"
                icon="plus"
                title="添加子商品"
                @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeAdd')"
              />
              <el-button
                v-if="
                  checkDelCondition(
                    scope.$index,
                    form.afterChangeProjectNeedGoodsList,
                    scope.row.batchNo
                  )
                "
                key="delCondition1"
                circle
                size="small"
                type="danger"
                icon="delete"
                title="删除"
                @click="handleChangeGoodsDelete(scope.row, scope.$index)"
              />
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="商品库商品" align="center" width="180" />
        <el-table-column label="单份数量" align="center" width="80">
          <template #default="scope">
            <Input
              v-model="scope.row.goodsNum"
              @input="
                numberFn({
                  data: form,
                  name: `afterChangeProjectNeedGoodsList[${scope.$index}].goodsNum`
                })
              "
              @keyup="calcTotal"
            />
          </template>
        </el-table-column>
        <el-table-column
          v-if="[1, 2].includes(form.businessType)"
          key="groupBuyingPrice3"
          label="单份集采结算价(转换前,不含运)"
          align="center"
          width="100"
        >
          <template #default="scope">
            <div
              :class="{
                redInput:
                  Number(scope.row.groupBuyingPrice) > Number(scope.row.spuGroupBuyingPrice),
                greenInput:
                  Number(scope.row.groupBuyingPrice) < Number(scope.row.spuGroupBuyingPrice),
                '': Number(scope.row.groupBuyingPrice) == Number(scope.row.spuGroupBuyingPrice)
              }"
            >
              <Input
                v-model="scope.row.groupBuyingPrice"
                @input="
                  numberFn({
                    data: form,
                    name: `afterChangeProjectNeedGoodsList[${scope.$index}].groupBuyingPrice`
                  })
                "
                @keyup="calcTotal"
              />
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="[1, 2].includes(form.businessType)"
          key="groupCostPrice3"
          prop="groupCostPrice"
          label="单份集采成本价(转换后)"
          align="center"
          width="100"
        />
        <el-table-column
          v-if="[0, 3, 6].includes(form.businessType)"
          key="goodsInPrice3"
          prop="goodsInPrice"
          label="单份一件代发结算价(转换前)"
          align="center"
          width="80"
        >
          <template #default="scope">
            <div
              :class="{
                redInput: Number(scope.row.goodsInPrice) > Number(scope.row.spuGoodsInprice),
                greenInput: Number(scope.row.goodsInPrice) < Number(scope.row.spuGoodsInprice),
                '': Number(scope.row.goodsInPrice) == Number(scope.row.spuGoodsInprice)
              }"
            >
              <Input
                v-model="scope.row.goodsInPrice"
                :disabled="form.businessType !== 6"
                @input="
                  numberFn({
                    data: form,
                    name: `afterChangeProjectNeedGoodsList[${scope.$index}].goodsInPrice`
                  })
                "
                @keyup="calcTotal"
              />
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="[0, 3, 6].includes(form.businessType)"
          key="costPrice3"
          prop="costPrice"
          label="单份一件代发成本价(转换后)"
          align="center"
          width="80"
        />
        <el-table-column prop="goodsTaxPoint" label="税点" align="center" width="55" />
        <el-table-column prop="supName" label="供应商" align="center" width="160">
          <template #default="scope">
            <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="cgName" label="采购员" align="center" width="80" />
        <el-table-column label="发货内容" align="center" width="200">
          <template #default="scope">
            <p class="remark" @click="handleGoodsRemark(scope.row.goodsRemark, '发货内容')">
              {{ scope.row.goodsRemark }}
            </p>
          </template>
        </el-table-column>
        <el-table-column label="采购备注" align="center" width="170">
          <template #default="scope">
            <Input
              v-model="scope.row.remark"
              type="textarea"
              :autosize="true"
              resize="none"
              :showWordLimit="false"
            />
          </template>
        </el-table-column>
        <el-table-column
          fixed="right"
          label="操作"
          align="center"
          width="110"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <div v-show="changeGoodsType !== 'view'">
              <el-button
                size="small"
                link
                type="primary"
                icon="edit"
                @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeEdit')"
                >编辑</el-button
              >
              <el-button
                size="small"
                link
                type="primary"
                icon="plus"
                @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeAdd')"
                >添加子商品</el-button
              >
              <el-button
                v-if="
                  checkDelCondition(
                    scope.$index,
                    form.afterChangeProjectNeedGoodsList,
                    scope.row.batchNo
                  )
                "
                key="delCondition1"
                size="small"
                link
                type="primary"
                icon="delete"
                @click="handleChangeGoodsDelete(scope.row, scope.$index)"
                >删除</el-button
              >
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-form-item style="margin-top: 20px" label="变更申请备注" prop="applyRemark">
        <Input
          v-model="form.applyRemark"
          type="textarea"
          :rows="4"
          placeholder="请输入变更申请备注"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          v-show="changeGoodsType !== 'view'"
          type="primary"
          :loading="loading"
          @click="submit"
          >确 定</el-button
        >
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { saveProjectNeedChangeRecord } from '@/apis/project/order'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data', 'changeGoodsType'])
const emit = defineEmits(['update:modelValue', 'onRefresh', 'handleProjectGoodsInfo'])
const rules = ref({})

const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const handleProjectGoodsInfo = (row, index, currentGoodsType) => {
  emit('handleProjectGoodsInfo', row, index, currentGoodsType)
}

const calcTotal = () => {}
const handleChangeGoodsDelete = (row, index) => {
  form.afterChangeProjectNeedGoodsList.splice(index, 1)
  calcTotal()
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      saveProjectNeedChangeRecord(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
<style lang="scss">
.dialog-footer {
  text-align: right;
}
.remark {
  width: 190px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
