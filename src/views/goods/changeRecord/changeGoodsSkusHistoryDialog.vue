<template>
  <el-dialog
    title="查看"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
    modal-class="modal"
    :align-center="true"
  >
    <el-table
      v-if="!['goodsUrl', 'goodsRollUrl', 'goodsDetailUrl'].includes(form.statsName)"
      v-loading="loading"
      :border="true"
      :data="form.goodsSkusInfoList"
    >
      <el-table-column prop="cateVals" label="规格" align="center" />
      <el-table-column prop="currentStock" label="库存" align="center" />
      <el-table-column prop="skuBarcode" label="商品条码" align="center" />
      <el-table-column prop="otherGoodsNo" label="外部商品编码" align="center" />
      <el-table-column prop="skuUrl" label="图片" align="center">
        <template #default="scope">
          <el-image
            :preview-teleported="true"
            v-if="scope.row.skuUrl"
            style="width: 60px; height: 60px"
            :src="scope.row.skuUrl"
            :preview-src-list="[scope.row.skuUrl]"
          >
          </el-image>
        </template>
      </el-table-column>
    </el-table>
    <div class="demo-image__lazy" style="text-align: center" v-else>
      <el-image
        :preview-teleported="true"
        v-for="url in form.imgUrls"
        :key="url"
        :src="url"
        lazy
      ></el-image>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { reactive, ref } from 'vue'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue'])
let form = reactive(props.data)

const loading = ref(false)
const close = () => {
  emit('update:modelValue', false)
}
</script>
