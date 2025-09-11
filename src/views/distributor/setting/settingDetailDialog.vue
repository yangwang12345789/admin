<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="1200px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <template #header>
      <div class="flex flex-left">
        <h4>
          {{ title }}
        </h4>
        <span class="danger" v-if="type === 'active'"
          >（批量修改活动后，会将客户的活动全部进行覆盖）</span
        >
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-steps :active="active" align-center>
        <el-step title="选择客户" />
        <el-step :title="type === 'active' ? '活动配置' : '商品配置'" />
      </el-steps>
      <div class="text-center" v-show="active === 1">
        <el-form-item
          style="margin: 30px 0"
          label-width="0px"
          label=""
          prop="customerType"
          class="center"
        >
          <el-radio-group v-model="form.customerType" @change="onChangeClient">
            <el-radio :value="1">全部客户</el-radio>
            <el-radio :value="2">指定客户</el-radio>
          </el-radio-group>
        </el-form-item>
        <template v-if="form.customerType === 2">
          <el-transfer
            filterable
            :filter-method="filterMethod"
            filter-placeholder="输入客户名称"
            :titles="['客户名称', '已选']"
            v-model="selectMallIds"
            :data="clientList"
            :props="{
              key: 'mallId',
              label: 'channelName'
            }"
            @change="onChangeTransfer"
          />
        </template>
      </div>
      <div class="text-center" v-show="active === 2" v-if="type !== 'active'">
        <el-button type="primary" style="margin: 30px 0" @click="handleAdd">{{
          type === 'add' ? '新增商品' : type === 'price' ? '修改商品' : '选择上/下架商品'
        }}</el-button>
        <template v-if="mallGoodsDialogVisible">
          <mallGoodsDialog
            v-if="active === 2"
            :fetchGoodsApi="type === 'add' ? queryMallFromGoodsList : queryMoreMallAllFromGoodsList"
            :fetchGoodsData="
              type === 'add' ? {} : { mallIdList: selectMallIds, customerType: form.customerType }
            "
            :data="form.goodsList"
            ref="mallGoodsDialogRef"
            v-model="mallGoodsDialogVisible"
            @onSubmit="onSelectGoods"
          />
        </template>
        <template v-if="form.goodsList.length > 0">
          <template v-if="['price', 'add'].includes(type)">
            <batchSelectGoodsTable v-model="form.goodsList" :hasDelete="true" />
          </template>
          <template v-else-if="type === 'onAndoff'">
            <el-form-item class="center online" label-width="0px" label="" prop="mallGoodsStatus">
              <el-radio-group v-model="form.mallGoodsStatus">
                <el-radio :value="1">上架</el-radio>
                <el-radio :value="0">下架</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-table :data="form.goodsList">
              <el-table-column width="120" label="序号" type="index" align="center" prop="index">
                <template #default="scope">{{ scope.$index + 1 }} </template>
              </el-table-column>
              <el-table-column label="商品编码" prop="goodsNo" />
              <el-table-column label="商品名称" prop="goodsName" />
            </el-table>
          </template>
        </template>
      </div>

      <div v-show="active === 2" v-else>
        <activeList
          ref="activeListRef"
          :fetchGoodsApi="queryMoreMallPublicFromGoodsList"
          :fetchGoodsData="{ mallIdList: selectMallIds, customerType: form.customerType }"
        />
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button :disabled="active === 1" @click="prev">上一步</el-button>
        <el-button
          type="primary"
          :disabled="selectMallIds.length === 0 && form.customerType === 2 && type !== 'active'"
          :loading="loading"
          @click="() => (active === 2 ? submit() : onSubmit())"
          >{{ active === 2 ? '确定' : '下一步' }}</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  queryAllChannelList,
  mallBatchSaveGoods,
  batchUpdateMallGoodsPrice,
  batchUpdateMallGoodsStatus,
  queryMoreMallPublicFromGoodsList,
  queryMoreMallAllFromGoodsList,
  queryMallFromGoodsList,
  batchUpdateMoreMallActive
} from '@/apis/distributor/setting'
import mallGoodsDialog from '@views/distributor/setting/mallGoodsDialog.vue'
import batchSelectGoodsTable from '@views/distributor/client/active/batchSelectGoodsTable.vue'
import activeList from './active/index.vue'
import { cloneDeep } from 'lodash'

const props = defineProps(['modelValue', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const title = computed(() => {
  return props.type === 'price'
    ? '批量修改商城商品价格'
    : props.type === 'add'
      ? '批量新增商城商品'
      : props.type === 'active'
        ? '批量修改活动'
        : '商品批量上/下架'
})
const active = ref(1)
const rules = ref({
  customerType: [{ required: true, message: '请选择客户', trigger: 'change' }],
  mallGoodsStatus: [{ required: true, message: '请选择上架/下架', trigger: 'change' }]
})
const formRef = ref()
let form = ref({
  goodsList: [],
  customerType: 1
})
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const resetGoodsflag = ref(false)
const onChangeClient = (v) => {
  if (form.value.customerType !== v) {
    resetGoodsflag.value = true
  }
}

const onChangeTransfer = (v) => {
  resetGoodsflag.value = true
}

const prev = () => {
  active.value--
}

/** 新增按钮操作 */
const mallGoodsDialogRef = ref()
const mallGoodsDialogVisible = ref(false)
const handleAdd = () => {
  mallGoodsDialogVisible.value = true
}

const onSelectGoods = (v) => {
  form.value.goodsList = cloneDeep(v)
}

const selectMallIds = ref([])
const clientList = ref([])
const getClientList = () => {
  queryAllChannelList().then((response) => {
    if (response.resCode === '200') {
      clientList.value = response.data || []
    }
  })
}

const filterMethod = (query, item) => {
  return item.channelName.includes(query)
}

const activeListRef = ref()
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      onSubmit()
    }
  })
}

const onSubmit = () => {
  if (active.value < 2) {
    if (form.value.customerType === 2 && selectMallIds.value.length === 0) {
      ElMessage.error('请指定客户')
      return
    }
    // 判断客户 和上一次选择的客户是否相同 不同清空第二步的选择商品的数据
    if (
      ['price', 'add', 'onAndoff'].includes(props.type) &&
      form.value.goodsList.length > 0 &&
      resetGoodsflag.value
    ) {
      form.value.goodsList = []
    }

    active.value++
  } else {
    const goodsList = form.value.goodsList.map((item) => ({
      goodsId: item.goodsId,
      mallGoodsPrice: item.goodsSellPrice,
      distributorCostPrice: item.distributorCostPrice,
      sort: item.sort
    }))
    if (['price', 'add', 'onAndoff'].includes(props.type)) {
      if (form.value.goodsList.length === 0) {
        ElMessage.error('请选择需要关联的商品')
        return
      }
    }
    loading.value = true
    let func =
      props.type === 'add'
        ? mallBatchSaveGoods
        : props.type === 'onAndoff'
          ? batchUpdateMallGoodsStatus
          : batchUpdateMallGoodsPrice

    const formData = {
      mallIdList: selectMallIds.value,
      customerType: form.value.customerType,
      goodsList
    }
    if (props.type === 'onAndoff') formData.mallGoodsStatus = form.value.mallGoodsStatus

    if (props.type === 'active') {
      func = batchUpdateMoreMallActive
      formData.activeList = activeListRef.value.getData()
    }

    func(formData).then((response) => {
      loading.value = false
      if (response.resCode === '200') {
        ElMessage.success(title.value + '成功')
        close()
      }
    })
  }
}

onMounted(() => {
  getClientList()
})
</script>
<style lang="scss">
.center > .el-form-item__content {
  justify-content: center;
  .el-form-item__error {
    position: static;
    margin-left: 20px;
  }
}
</style>

<style scoped>
.danger {
  font-size: 12px;
}
/* Vue 3 使用 :deep() */
:deep(.el-transfer-panel) {
  width: 300px;
}

:deep(.el-transfer-panel__left) {
  width: 250px;
}

:deep(.el-transfer-panel__right) {
  width: 400px;
}

/* Vue 2 使用 /deep/ 或 >>> */
/* /deep/ .el-transfer-panel {
  width: 300px;
} */
</style>
