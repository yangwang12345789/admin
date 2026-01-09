<template>
  <el-table
    :data="schemeDTOList"
    :border="true"
    max-height="760"
    :scrollbar-always-on="true"
    class="project_goods_list_wrap"
    :span-method="spanMethod"
    ref="schemeDTOListTableRef"
  >
    <el-table-column label="序号" type="index" align="center" prop="index" fixed="left">
      <template #default="scope">{{ scope.row.schemeIndex }} </template>
    </el-table-column>
    <el-table-column label="方案ID" align="center" width="80" prop="projectSchemeId"  >
      <template #default="scope">
        <template v-if="scope.row && String(scope.row.projectSchemeId).indexOf('id')===-1">
          {{scope.row.projectSchemeId}}
        </template>
        <template v-else>-</template>
      </template>
    </el-table-column>
    <el-table-column
      v-if="[0, 1].includes(businessType)"
      key="boxNo1"
      label="礼券ID"
      align="center"
      width="160"
      prop="boxNo"
    >
      <template #default="scope">
        <Input v-model="scope.row.boxNo" :disabled="disabled" @keyup="calcSchemeBoxNo" />
      </template>
    </el-table-column>
    <el-table-column
      label="方案名称"
      align="center"
      width="160"
      prop="schemeName"
    >
      <template #default="scope">
        <el-form-item
          :label-width="0"
          class="no-width"
          label=""
          :prop="'schemeDTOList.' + scope.$index + '.schemeName'"
          :rules="[
            {
              required: true,
              message: '方案名称不能为空',
              trigger: 'blur'
            }
          ]"
        >
          <Input
            v-model="scope.row.schemeName"
            type="textarea"
            :autosize="true"
            resize="none"
            :showWordLimit="false"
            :disabled="disabled"
          />
        </el-form-item>
        <div v-if="['add', 'edit', 'highEdit', 'refund', 'supplement'].includes(type)">
          <el-button
            size="small"
            link
            type="danger"
            icon="delete"
            class="btn-del"
            @click="handleProjectGoodsSalesDelete(scope.row, scope.$index)"
            >删除</el-button
          >
        </div>
      </template>
    </el-table-column>
    <el-table-column label="方案明细" align="center" width="260" prop="schemeDetail">
      <template #default="scope">
        <el-form-item
          :label-width="0"
          class="no-width"
          label=""
          :prop="'schemeDTOList.' + scope.$index + '.schemeDetail'"
          :rules="[
            {
              required: true,
              message: '方案明细不能为空',
              trigger: 'blur'
            }
          ]"
        >
          <Input v-model="scope.row.schemeDetail" type="textarea" :rows="3" :disabled="disabled" />
        </el-form-item>
      </template>
    </el-table-column>
    <el-table-column label="方案数量" align="center" width="90" prop="schemeNum">
      <template #default="scope">
        <span v-if="[0, 1].includes(businessType)" key="schemeNum1">-</span>
        <el-form-item
          v-else
          key="schemeNum2"
          :label-width="0"
          class="no-width"
          label=""
          :prop="'schemeDTOList.' + scope.$index + '.schemeNum'"
          :rules="[
            {
              validator: validateEmpty,
              required: true,
              message: '方案数量不能为空',
              trigger: 'blur'
            }
          ]"
        >
          <Input
            v-model="scope.row.schemeNum"
            :disabled="disabled"
            @keyup="(e) => onInputSchemeNum(e.target.value)"
            @input="
              numberFn({
                data: schemeDTOList[scope.$index],
                name: `schemeNum`,
                isInt: true,
                min: 1
              })
            "
          />
        </el-form-item>
      </template>
    </el-table-column>
    <el-table-column
      prop="schemeSalesPrice"
      :label="
        [0, 1].includes(businessType) ? '方案商品价格(商城商品显示价格)' : '单份方案售价(折扣后)'
      "
      align="center"
      width="100"
    >
      <template #default="scope">
        <el-form-item
          key="schemeNum2"
          :label-width="0"
          class="no-width"
          label=""
          :prop="'schemeDTOList.' + scope.$index + '.schemeSalesPrice'"
          :rules="[
            {
              validator: validateEmpty,
              required: true,
              message: '单份方案售价不能为空',
              trigger: 'blur'
            }
          ]"
        >
          <Input
            v-model="scope.row.schemeSalesPrice"
            :disabled="disabled || getSchemeSalesPriceDisabled(scope.row)"
            @keyup="(e) => onInputSchemeSalesPrice(e.target.value)"
            @input="
              numberFn({
                data: schemeDTOList[scope.$index],
                name: `schemeSalesPrice`
              })
            "
          />
        </el-form-item>
      </template>
    </el-table-column>
    <el-table-column
      prop="schemeCostPrice"
      label="单份方案成本价(折扣后)"
      align="center"
      width="100"
    />
    <el-table-column label="销售备注" align="center" width="160" prop="schemeRemark">
      <template #default="scope">
        <Input
          v-model="scope.row.schemeRemark"
          type="textarea"
          :autosize="true"
          resize="none"
          :disabled="disabled"
          :showWordLimit="false"
        />
      </template>
    </el-table-column>
    <el-table-column label="方案明细序列号" align="center" width="120" prop="goodsSerialNumber">
      <template #default="scope">
        <Input
          v-model="scope.row.goodsSerialNumber"
          type="textarea"
          :autosize="true"
          resize="none"
          :showWordLimit="false"
          :disabled="!['opeAudit', 'highEdit'].includes(type)"
        />
      </template>
    </el-table-column>
    <el-table-column prop="goodsNo" label="商品编码" align="center" width="130">
      <template #default="scope">
        <p v-if="scope.row.goodsNo">{{ scope.row.goodsNo }}</p>
        <template v-if="['opeAudit', 'highEdit'].includes(type)">
          <el-button
            circle
            size="small"
            type="primary"
            icon="edit"
            title="编辑"
            @click="handleProjectGoodsInfo(scope.row, scope.$index, 'edit', scope)"
          />
          <el-button
            circle
            size="small"
            type="warning"
            icon="plus"
            title="添加子商品"
            @click="handleProjectGoodsInfo(scope.row, scope.$index, 'add', scope)"
          />
          <el-button
            v-if="checkDelCondition(scope.row, scope.$index)"
            key="delCondition"
            circle
            size="small"
            type="danger"
            icon="delete"
            title="删除"
            @click="handleProjectGoodsDelete(scope.row, scope.$index)"
          />
        </template>
      </template>
    </el-table-column>
    <el-table-column prop="goodsName" label="商品库商品" align="center" width="250">
      <template #default="scope">
        <div
          class="link"
          @click="handleGoodsRemark(scope.row.deliveryContent || '暂无数据', '发货内容')"
        >
          <Tooltip :content="scope.row.goodsName" :row="3" />
        </div>
      </template>
    </el-table-column>
    <el-table-column label="单份数量" align="center" width="80">
      <template #default="scope">
        <el-form-item
          v-if="['opeAudit', 'highEdit'].includes(type)"
          :label-width="0"
          class="no-width"
          label=""
          :prop="'schemeDTOList.' + scope.$index + '.goodsNum'"
          :rules="[
            {
              validator: validateEmpty,
              required: true,
              message: '单份数量不能为空',
              trigger: 'blur'
            }
          ]"
        >
          <Input
            v-model="scope.row.goodsNum"
            @input="
              numberFn({
                data: schemeDTOList[scope.$index],
                name: `goodsNum`,
                isInt: true,
                min: 1
              })
            "
            @keyup="
              (v) =>
                onInputGoodsNum(v, scope.$index, sendTypeOptionsMapping.get(scope.row.sendType))
            "
          />
        </el-form-item>
        <el-input v-else :disabled="true" v-model="scope.row.goodsNum" />
      </template>
    </el-table-column>

    <el-table-column key="sendType" label="发货类型" align="center" width="100">
      <template #default="scope">
        <el-select
          v-if="['opeAudit', 'highEdit'].includes(type)"
          v-model="scope.row.sendType"
          placeholder="Select"
          size="small"
          :disabled="
            ![2, 7].includes(businessType) ||
            !['opeAudit', 'highEdit'].includes(type) ||
            scope.row.oneSendType === 2
          "
          @change="(v) => onChangeSendType(scope.$index, v)"
        >
          <el-option
            v-for="item in sendTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <span v-else>{{ sendTypeOptionsMapping.get(scope.row.sendType)?.label }}</span>
      </template>
    </el-table-column>
    <el-table-column
      key="initMtSupPrice"
      prop="initMtSupPrice"
      label="商品库结算价"
      align="center"
      width="100"
    >
      <template #default="scope" v-if="schemeDTOList.length > 0">
        <span>{{ scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.init] }}</span>
      </template>
    </el-table-column>

    <el-table-column
      key="spuMtSupPrice"
      prop="spuMtSupPrice"
      label="项目商品结算价"
      align="center"
      width="100"
    >
      <!-- 商品库结算价>项目商品结算价  绿色
        商品库结算价<项目商品结算价  红色 -->
      <template #default="scope" v-if="schemeDTOList.length > 0">
        <template v-if="[2, 7].includes(businessType)">
          <div
            :class="{
              redInput:
                Number(scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.init]) <
                Number(scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.spu]),
              greenInput:
                Number(scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.init]) >
                Number(scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.spu]),
              '':
                Number(scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.init]) ==
                Number(scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.spu])
            }"
          >
            <el-form-item
              v-if="['opeAudit', 'highEdit'].includes(type)"
              :label-width="0"
              class="no-width"
              label=""
              :prop="
                'schemeDTOList.' +
                scope.$index +
                '.' +
                sendTypeOptionsMapping.get(scope.row.sendType)?.spu
              "
              :rules="[
                {
                  validator: validateEmpty,
                  required: true,
                  message: '项目商品结算价不能为空',
                  trigger: 'blur'
                }
              ]"
            >
              <Input
                v-model="scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.spu]"
                @input="
                  numberFn({
                    data: schemeDTOList[scope.$index],
                    name: `[${[sendTypeOptionsMapping.get(scope.row.sendType)?.spu]}]`
                  })
                "
                @keyup="calcSchemeGoodsPrice"
              />
            </el-form-item>
            <el-input
              v-else
              :disabled="true"
              v-model="scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.spu]"
            />
          </div>
        </template>
        <template v-else>
          <span>{{ scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.spu] }}</span>
        </template>
      </template>
    </el-table-column>

    <el-table-column
      key="spuMtCostPrice"
      prop="spuMtCostPrice"
      label="项目商品成本价"
      align="center"
      width="100"
    >
      <template #default="scope" v-if="schemeDTOList.length > 0">
        <span>{{ scope.row[sendTypeOptionsMapping.get(scope.row.sendType)?.cost] }}</span>
      </template>
    </el-table-column>
    <el-table-column prop="spuTaxValue" label="税点" align="center" width="60" />
    <el-table-column prop="supName" label="供应商" align="center" width="160">
      <template #default="scope">
        <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
      </template>
    </el-table-column>
    <el-table-column prop="cgName" label="采购员" align="center" width="80" />
    <el-table-column label="发货内容" align="center" width="220">
      <template #default="scope">
        <span class="link" @click="handleGoodsRemark(scope.row.deliveryContent, '发货内容')">
          <Tooltip :content="scope.row.deliveryContent" />
        </span>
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
          :disabled="!['opeAudit', 'highEdit'].includes(type)"
        />
      </template>
    </el-table-column>
    <el-table-column
      label="操作"
      align="center"
      width="110"
      fixed="right"
      class-name="small-padding fixed-width"
      v-if="['opeAudit', 'highEdit'].includes(type) || hasDelete"
    >
      <template #default="scope">
        <el-button
          size="small"
          link
          type="primary"
          icon="edit"
          v-show="['opeAudit', 'highEdit'].includes(type)"
          @click="handleProjectGoodsInfo(scope.row, scope.$index, 'edit', scope)"
          >编辑</el-button
        >
        <el-button
          size="small"
          link
          type="primary"
          icon="plus"
          v-show="['opeAudit', 'highEdit'].includes(type)"
          @click="handleProjectGoodsInfo(scope.row, scope.$index, 'add', scope)"
          >添加子商品</el-button
        >
        <el-button
          v-if="checkDelCondition(scope.row, scope.$index) || hasDelete"
          key="delCondition"
          size="small"
          link
          type="danger"
          icon="delete"
          v-show="['opeAudit', 'highEdit'].includes(type) || hasDelete"
          @click="handleProjectGoodsDelete(scope.row, scope.$index)"
          >删除</el-button
        >
      </template>
    </el-table-column>
  </el-table>

  <template v-if="selectGoodsDialogVisible">
    <selectGoodsDialog
      v-model="selectGoodsDialogVisible"
      @onSuccess="onSubmitProjectEditGoods"
      :type="currentGoodsType"
      :data="selectGoodsDialogData"
      :searchParams="{
        oneSendType: [2, 7].includes(businessType) ? undefined : 1
      }"
    />
  </template>
</template>
<script setup>
import { ref, nextTick } from 'vue'
import selectGoodsDialog from '@views/project/components/detail/selectGoodsDialog.vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validateEmpty } = useCommonMixins()
import { ElMessageBox } from 'element-plus'
import { schemeColumnKey, sendTypeOptions, sendTypeOptionsMapping } from '@/apis/project/order'

const props = defineProps({
  modelValue: {
    type: Array,
    default: []
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  },
  businessType: {
    type: Number
  },
  hasDelete: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits([
  'update:modelValue',
  'calcProjectGoodsCostMoneyTotal',
  'calcProjectSalesMoneyTotal',
  'calcSchemeCostPrice',
  'calcSchemeGoodsPrice',
  'calcBoxNominalCostPrice',
  'getSchemeSalesPriceDisabled',
  'setProjectSchemeSalesPrice'
])
const schemeDTOList = ref(props.modelValue || [])

const onUpdateValue = () => {
  nextTick(() => {
    emit('update:modelValue', schemeDTOList.value || [])
  })
}

const calcSchemeGoodsPrice = () => {
  nextTick(() => {
    emit('calcSchemeGoodsPrice')
    emit('calcSchemeCostPrice')
    emit('calcBoxNominalCostPrice')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}
// 获取每个 projectSchemeId 的 rowSpan
const getRowSpan = (projectSchemeId) => {
  return schemeDTOList.value.filter((item) => item.projectSchemeId === projectSchemeId).length
}

const schemeDTOListTableRef = ref()
// span-method 用来设置合并单元格的行数
const spanMethod = ({ rowIndex, columnIndex }) => {
  const row = schemeDTOList.value[rowIndex]
  const column = schemeDTOListTableRef.value?.columns[columnIndex]
  // 合并 "方案名称" 和 "销售价格" 列
  if (column.property && schemeColumnKey.includes(column.property)) {
    const currentRow = schemeDTOList.value[rowIndex]
    const previousRow = schemeDTOList.value[rowIndex - 1]

    // 如果当前行和上一行的 projectSchemeId 相同，表示它们属于同一个方案，应该合并
    if (rowIndex > 0 && currentRow.projectSchemeId === previousRow.projectSchemeId) {
      return { rowspan: 0, colspan: 0 } // 不显示，合并
    }

    // 否则，显示该行并设置 rowspan
    const rowspan = getRowSpan(row.projectSchemeId)
    return { rowspan, colspan: 1 }
  }

  // 对于其他列 (如商品编号、商品名称、销售价格)，不进行合并
  return { rowspan: 1, colspan: 1 }
}

const checkDelCondition = (row, index) => {
  const currentGoodsLength = schemeDTOList.value.filter(
    (item) => item.projectSchemeId === row.projectSchemeId && !!item.goodsId
  )
  return currentGoodsLength.length > 1
}

const calcSchemeBoxNo = () => {
  nextTick(() => {
    emit('setProjectSchemeSalesPrice')
  })
}
// 销售删除方案
const handleProjectGoodsSalesDelete = (row, index) => {
  schemeDTOList.value = schemeDTOList.value.filter(
    (item) => item.projectSchemeId !== row.projectSchemeId
  )
  onUpdateValue()
  nextTick(() => {
    emit('calcBoxNominalCostPrice')
    emit('calcProjectSalesMoneyTotal')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}
// 输入方案数量
const onInputSchemeNum = () => {
  nextTick(() => {
    emit('calcProjectSalesMoneyTotal')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}

// 输入方案商品价格
const onInputSchemeSalesPrice = () => {
  nextTick(() => {
    emit('calcProjectSalesMoneyTotal')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}

// 切换发货类型
const onChangeSendType = (index, v) => {
  schemeDTOList.value[index].sendType = v
  onUpdateValue()

  // 切换项目结算价，成本价
  nextTick(() => {
    emit('calcSchemeCostPrice')
    emit('calcBoxNominalCostPrice')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}

// 输入单份商品数量
const onInputGoodsNum = (e, index, currentGoodsObj) => {
  const num = e.target.value
  const currentGoodsRow = schemeDTOList.value[index] || {}
  currentGoodsRow.schemeCostPrice = num * currentGoodsRow[currentGoodsObj?.cost]
  onUpdateValue()
  nextTick(() => {
    emit('calcSchemeCostPrice')
    emit('calcBoxNominalCostPrice')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}

const selectGoodsDialogVisible = ref(false)
const selectGoodsDialogData = ref()
const currentGoodsType = ref()
// 添加子商品;方案的子商品发货类型默认跟随第一个子商品类型一致，可切换
const handleProjectGoodsInfo = (row, index, operationType, scope) => {
  console.log('>>> index', scope)
  const firstSendType = schemeDTOList.value.find(
    (item) => item.projectSchemeId === row.projectSchemeId
  )
  selectGoodsDialogData.value = {
    ...row,
    sendType: firstSendType ? firstSendType.sendType : row.sendType,
    currentChildIndex: index
  }
  currentGoodsType.value = operationType
  selectGoodsDialogVisible.value = true
}
// 采购删除商品
const handleProjectGoodsDelete = (row, index) => {
  schemeDTOList.value.splice(index, 1)
  onUpdateValue()
  nextTick(() => {
    emit('calcSchemeCostPrice')
    emit('calcBoxNominalCostPrice')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}
// 添加子商品或者编辑
const onSubmitProjectEditGoods = (addGoodsObj) => {
  const { currentChildIndex } = selectGoodsDialogData.value
  if (currentGoodsType.value === 'add') {
    schemeDTOList.value.splice(currentChildIndex + 1, 0, addGoodsObj)
  } else if (currentGoodsType.value === 'edit') {
    schemeDTOList.value[currentChildIndex] = {...addGoodsObj}
  }
  schemeDTOList.value = [].concat(schemeDTOList.value)
  onUpdateValue()
  calcSchemeGoodsPrice()

  console.log(">>>>schemeDTOList",schemeDTOList)
  nextTick(() => {
    emit('calcSchemeCostPrice')
    emit('calcBoxNominalCostPrice')
    emit('calcProjectGoodsCostMoneyTotal')
  })
}

const getSchemeSalesPriceDisabled = (current) => {
  emit('getSchemeSalesPriceDisabled', current)
  return current.schemeSalesPriceDisabled
}
// 查看发货内容
const handleGoodsRemark = (val, title) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, title, {
    confirmButtonText: '关闭',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}

defineExpose({
  setDefaultValue: (value) => {
    schemeDTOList.value = value
  }
})
</script>
<style lang="scss" scoped>
.ell {
  width: 260px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
.btn-del {
  margin-top: 15px;
}
</style>
<style lang="scss">
// .no-width.is-error {
//   overflow: visible;
//   position: relative;
//   height: 50px;
// }
// .no-width.is-error > .el-form-item__content {
//   overflow: visible;
//   position: static;
// }
// .no-width.is-error .el-form-item__error {
//   top: -6px;
// }
</style>
