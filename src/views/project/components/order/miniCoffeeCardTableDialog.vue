<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">生成咖啡卡券</span>
        <span class="subtitle">{{ data.projectName }}</span>
      </div>
    </template>

    <el-table :data="data.list" style="margin-bottom: 30px" :border="true">
      <el-table-column prop="cardShowPrice" label="卡券面值" align="center" width="100" />
      <el-table-column prop="cardNum" label="卡券数量" align="center" width="100" />
      <el-table-column label="卡券类型" align="center" width="120">
        <template #default="scope">
          <EnumTag :mapping="coffeeCardTypeOptionsMapping" name="cardType" :scope="scope" />
        </template>
      </el-table-column>
      <el-table-column
        prop="goodsNoAndGoodsName"
        label="商品信息"
        align="center"
        :formatter="showEmptyTable"
      />
      <el-table-column prop="limitTime" label="有效日期" align="center" width="160" />
      <el-table-column label="操作" align="center" width="110" fixed="right">
        <template #default="scope">
          <el-button
            link
            v-if="scope.row.coffeeCardGenerateStatus !== 1"
            type="primary"
            icon="CircleCheckFilled"
            @click="handleCreateSingleCard(scope.row, 'create')"
          >
            生成
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
  <template v-if="miniCoffeeCardFormDialogVisible">
    <miniCoffeeCardFormDialog
      v-model="miniCoffeeCardFormDialogVisible"
      :data="miniCoffeeCardFormDialogData"
      @onRefresh="onRefresh"
      @close="close"
      :type="type"
    />
  </template>
</template>
<script setup>
import { ref } from 'vue'
import { queryReadyCreateProjectMiniCard } from '@/apis/project/order'
import { coffeeCardTypeOptionsMapping } from '@/apis/coffeemini/card'
import miniCoffeeCardFormDialog from '@views/project/components/order/miniCoffeeCardFormDialog.vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { showEmptyTable } = useCommonMixins()
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const close = () => {
  emit('update:modelValue', false)
}
const onRefresh = () => {
  emit('onRefresh')
}
const type = ref()
const miniCoffeeCardFormDialogData = ref()
const miniCoffeeCardFormDialogVisible = ref(false)
const handleCreateSingleCard = (row, operationType) => {
  queryReadyCreateProjectMiniCard({
    projectCardId: row.projectCardId
  }).then((response) => {
    if (response.resCode === '200') {
      type.value = operationType
      miniCoffeeCardFormDialogData.value = response.data
      miniCoffeeCardFormDialogVisible.value = true
    }
  })
}
</script>
