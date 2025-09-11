<template>
  <el-dialog
    :align-center="true"
    title="商品配置"
    :model-value="modelValue"
    width="80%"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <TableWithSearchForm
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :hasPagination="false"
      ref="tableRef"
      :hasExpand="true"
      searchPaddingLeft="24px"
      rowKey="goodsId"
      @selection-change="onSelectionChange"
      label-width="120px"
    >
      <template #btn>
        <el-button type="primary" icon="plus" size="small" @click="handleAdd">新增商品</el-button>

        <el-button
          type="danger"
          icon="delete"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleDelete"
          >移除</el-button
        >
      </template>
      <template #spuUseType="scope">
        <EnumTag :mapping="spuUseTypeOptionsMapping" name="spuUseType" :scope="scope" />
      </template>

      <template #goodsStatus="scope">
        <EnumTag :mapping="goodsStatusOptions2Mapping" name="goodsStatus" :scope="scope" />
      </template>

      <template #homeShowStatus="scope">
        <div>
          <el-switch v-model="scope.row.homeShowStatus" :active-value="1" :inactive-value="0">
          </el-switch>
          <!-- <span class="active"> {{ scope.row.homeShowStatus === 1 ? '开启' : '关闭' }}</span> -->
        </div>
      </template>

      <template #goodsCreateTime="scope">
        <div v-show="scope.row.createTime">{{ scope.row.createTime }}</div>
        <div>{{ scope.row.auditSuccessTime || '-' }}</div>
      </template>
      <template #sort="scope">
        <Input
          v-model="scope.row.sort"
          @input="
            numberFn({
              data: list,
              name: `[${scope.index}].sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          @blur="(e) => sortLoseFcous(scope.index, scope.row, e.target.value)"
        />
      </template>

      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            link
            type="primary"
            icon="edit"
            @click="handleHandpickLabel(scope.index, scope.row)"
            >配置精选</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="onSubmitGoods">确 定</el-button>
      </div>
    </template>
  </el-dialog>
  <template v-if="mallGoodsDialogVisible">
    <mallGoodsDialog
      ref="mallGoodsDialogRef"
      v-model="mallGoodsDialogVisible"
      :fetchGoodsApi="fetchGoodsApi"
      :fetchGoodsData="fetchGoodsData"
      :data="list"
      @onSubmit="onSelectGoods"
    />
  </template>
  <template v-if="labelDialogVisible">
    <activeLabelDialog
      :data="labelDialogData"
      :hasSubmit="true"
      :selected="list.value"
      v-model="labelDialogVisible"
      @onSubmit="onSubmitLabel"
    />
  </template>
</template>
<script setup>
import { activeStatusOptionsMapping } from '@/apis/distributor/active'
import { spuUseTypeOptionsMapping } from '@/apis/gift/coupon'
import { ref, reactive, onMounted, computed, nextTick } from 'vue'
import { columns } from './activeGoodsConstants'
import { capitalizeFirstLetter } from '@/utils'
import { goodsStatusOptions2Mapping } from '@/apis/goods/goods'
import { mallGoodsStatusOptionsMapping } from '@/apis/gift/coupon'
import activeLabelDialog from '@views/distributor/client/active/activeLabelDialog.vue'
import { queryMallGoodsInfo } from '@/apis/distributor/distributor'
import useCommonMixins from '@/hooks/useCommonMixins'
import mallGoodsDialog from '@views/distributor/setting/mallGoodsDialog.vue'
const { numberFn } = useCommonMixins()
import { ElMessageBox, ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'fetchGoodsData', 'fetchGoodsApi'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const close = () => {
  emit('update:modelValue', false)
}
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))

let list = ref(props.data?.activeGoodsList || [])

const searchFormRules = reactive({})
let selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}

const tableRef = ref()

const onSort = () => {
  list.value = list.value.sort((a, b) => a.sort - b.sort)
}
// 排序
const sortLoseFcous = (index, row, v) => {
  onSort()
}

// 配置精选
const labelDialogVisible = ref(false)
const labelDialogData = ref()
const handleHandpickLabel = (index, row) => {
  labelDialogData.value = {
    ...row,
    index
  }
  labelDialogVisible.value = true
}

const onSubmitLabel = (v) => {
  list.value.splice(v.index, 1, v)
}

/** 删除按钮操作 */
const handleDelete = () => {
  const toDelete = selectTableRow.value.map((item) => item.goodsId)

  list.value = list.value.filter((item) => !toDelete.includes(item.goodsId))

  tableRef.value?.clearSelection()
}
const mallGoodsDialogVisible = ref(false)
const mallGoodsDialogRef = ref()
const handleAdd = () => {
  mallGoodsDialogVisible.value = true
}

const onSelectGoods = (v) => {
  list.value = cloneDeep(v)
}

const onSubmitGoods = () => {
  console.log('>>> submit', list.value)
  emit('onSubmit', cloneDeep(list.value))
  close()
}
</script>
