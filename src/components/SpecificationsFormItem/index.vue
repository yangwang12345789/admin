<template>
  <div class="width-all">
    <el-row class="flex">
      <div class="goods-spec" :style="{ width: `${labelWidth}px` }">商品规格</div>
      <div class="flex-1">
        <div v-for="(attr, index) in cateList" :key="index" class="goods-container">
          <div class="goods-content">
            <div class="goods-content-box">
              <div class="goods-content-left">
                <el-form :disabled="disabled">
                  <el-form-item label="规格名">
                    <el-input
                      v-model="attr.cateName"
                      placeholder="请输入规格名"
                      @blur="onInputCateName(attr, index)"
                    />
                  </el-form-item>
                  <el-form-item label="规格值">
                    <div v-for="(tag, index2) in attr.cateValueList" :key="index2">
                      <template
                        v-if="
                          editObj.index === index &&
                          editObj.index2 === index2 &&
                          editObj.visible === true
                        "
                      >
                        <el-input
                          :ref="(e) => setInputRef(e, index, index2, 2)"
                          @blur="onEditCateVal(v, index, index2)"
                          @keyup.enter="onEditCateVal(v, index, index2)"
                          v-model="editObj.value"
                          class="input-new-tag"
                        />
                      </template>
                      <template v-else>
                        <el-tag
                          :closable="!disabled"
                          :disable-transitions="false"
                          @close="handleClose(tag, index, index2)"
                        >
                          <div class="tag-flex">
                            <span>{{ tag.cateValue }}</span>
                            <el-icon v-if="!disabled" @click="handleEdit(tag, index, index2)"
                              ><Edit
                            /></el-icon>
                          </div>
                        </el-tag>
                      </template>
                    </div>
                    <el-input
                      v-if="attr.inputVisible"
                      :ref="(e) => setInputRef(e, index, index2, 1)"
                      v-model="attr.inputValue"
                      class="input-new-tag"
                      @blur="onInputCateVal(attr.inputValue, index)"
                      @keyup.enter="onInputCateVal(attr.inputValue, index)"
                    />
                    <el-button
                      v-if="!disabled && !attr.inputVisible"
                      class="button-new-tag"
                      @click="onAdd(attr, index, index2)"
                      >+ 添加</el-button
                    >
                  </el-form-item>
                </el-form>
              </div>
              <div class="goods-content-right" v-if="!disabled">
                <el-link type="danger" @click="delPrivateSpec(index)">删除规格</el-link>
              </div>
            </div>
          </div>
        </div>
        <el-button
          v-if="cateList.length < 3"
          class="goods-spec-add"
          type="primary"
          icon="plus"
          plain
          :disabled="disabled"
          @click="addPrivateSpec"
          >添加规格</el-button
        >
      </div>
    </el-row>

    <el-row
      v-if="tableColumnList.tableHeaderList.length !== 0"
      class="flex width-all goodssku-list"
    >
      <div class="goods-spec" :style="{ width: `${labelWidth}px` }">规格明细</div>
      <el-table
        class="flex-1"
        ref="multipleTable"
        :data="tableColumnList.tableBodyList"
        stripe
        tooltip-effect="dark"
        :border="true"
      >
        <el-table-column
          v-for="(item, index) in tableColumnList.tableHeaderList"
          :key="item.prop"
          :label="item.propName"
          :property="item.prop"
          align="center"
        >
          <template #default="scope">
            <span>{{ scope.row.cateVals.split(',')[index] }}</span>
          </template>
        </el-table-column>
        <el-table-column label="库存">
          <template #default="scope">
            <el-form-item
              class="no-margin"
              label-width="0px"
              :prop="`cate.goodsSkuList[${scope.$index}].currentStock`"
              :rules="[{ required: true, message: '请输入库存', trigger: 'blur' }]"
            >
              <el-input
                v-model.number="scope.row.currentStock"
                @blur="onCalcGoodsStock(scope.row.currentStock)"
                @input="
                  numberFn({
                    data: tableColumnList,
                    name: `tableBodyList[${scope.$index}].currentStock`,
                    isInt: true
                  })
                "
                :disabled="disabled"
              />
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column label="商品条码(69码)" width="300">
          <template #header>
            商品条码(69码)
            <div class="info info2">如单品无条形码则填写0，组合品无条形码则填写9</div>
          </template>
          <template #default="scope">
            <el-form-item
              class="no-margin"
              label-width="0px"
              :prop="`cate.goodsSkuList[${scope.$index}].skuBarcode`"
              :rules="[{ required: true, message: '请输入商品条码(69码)', trigger: 'blur' }]"
            >
              <el-input v-model="scope.row.skuBarcode" :disabled="disabled" />
              <a
                v-if="scope.row.skuBarcode"
                target="_blank"
                class="link check"
                :href="
                  'https://www.gds.org.cn/#/barcodeList/index?type=barcode&keyword=' +
                  scope.row.skuBarcode
                "
                >校验</a
              >
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="外部商品编码">
          <template #default="scope">
            <el-form-item
              class="no-margin"
              label-width="0px"
              :prop="`cate.goodsSkuList[${scope.$index}].otherGoodsNo`"
            >
              <el-input v-model="scope.row.otherGoodsNo" :disabled="disabled" />
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="图片" align="center">
          <template #default="scope">
            <UploadPreviewButton
              :ref="
                (el) => {
                  if (el) uploadPreviewButtonRef[scope.$index] = el
                }
              "
              :imageSize="80"
              list-type="text"
              v-model="scope.row.skuUrl"
              :disabled="disabled"
            />
          </template>
        </el-table-column>
      </el-table>
    </el-row>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { ref, nextTick, reactive } from 'vue'
import { cloneDeep } from 'lodash'
const props = defineProps({
  modelValue: {
    type: Object,
    default: {
      cateList: [],
      goodsSkuList: []
    }
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  },
  labelWidth: {
    type: Number
  }
})
const initCateList = (input) => {
  return input.map((item) => {
    return {
      cateName: item.cateName,
      cateValueList: item.cateValueList.map((val) => {
        return { cateValue: val }
      }),
      inputValue: '',
      inputVisible: false
    }
  })
}
const getTableHeaderList = (cateList) => {
  let obj = {}
  cateList.forEach((item) => {
    if (item.cateName) {
      obj[item.cateName] = item.cateValueList
    }
  })

  return Object.keys(obj).map((item) => ({
    prop: item,
    propName: item
  }))
}

const emit = defineEmits(['update:modelValue', 'calcGoodsStock', 'setGoodsStock'])
const cateList = ref([])

const tableColumnList = ref({
  tableHeaderList: [],
  tableBodyList: []
})

const onCalcGoodsStock = (v) => {
  let stockNum = 0
  tableColumnList.value.tableBodyList.forEach((val) => {
    stockNum += val.currentStock || 0
  })
  emit('calcGoodsStock', stockNum)
}
const inputRefs = ref({}) // 存储input的refs
const editInputRefs = ref({}) // 存储input的refs
// 设置input的ref
const setInputRef = (el, index, index2, type) => {
  if (el) {
    if (type === 1) {
      inputRefs.value[`${index}-${index2}`] = el
    } else {
      editInputRefs.value[`${index}-${index2}`] = el
    }
  }
}
const editObj = ref({
  visible: false,
  value: '',
  index: null,
  index2: null
})
const handleEdit = (tag, i, j) => {
  editObj.value = {
    visible: true,
    value: tag.cateValue,
    index: i,
    index2: j
  }
  nextTick((_) => {
    editInputRefs.value[`${i}-${j}`].focus()
  })
}

const addPrivateSpec = () => {
  cateList.value.push({
    cateName: '',
    cateValueList: [],
    inputVisible: false,
    inputValue: ''
  })
  nextTick(() => {
    generateCombinations(cateList.value)
  })
}
const delPrivateSpec = (index) => {
  cateList.value.splice(index, 1)
  if (!cateList.value.length) {
    emit('setGoodsStock', false)
  }
  nextTick(() => {
    generateCombinations(cateList.value)
  })
}
const onAdd = (item, index, index2) => {
  item.inputVisible = true

  nextTick((_) => {
    inputRefs.value[`${index}-${index2}`].focus()
  })
}

const getIsRepeatCateList = (v, index) => {
  const array = cateList.value[index].cateValueList.map((key) => key.cateValue)
  return array.indexOf(v) > -1
}
const getEditIsRepeatCateList = (v, index, index2) => {
  const array = cateList.value[index].cateValueList.map((key) => key.cateValue)
  return array.indexOf(v) > -1 && array.indexOf(v) !== index2
}
const onEditCateVal = (v, index, index2) => {
  if (!editObj.value.value) {
    ElMessage.warning('请输入规格值')
    return
  }
  const isRepeat = getEditIsRepeatCateList(editObj.value.value, index, index2)
  if (isRepeat) {
    ElMessage.warning('规格值不可重复')
    return
  }
  cateList.value[index].cateValueList[index2].cateValue = editObj.value.value

  nextTick(() => {
    editObj.value.visible = false
    generateCombinations(cateList.value)
  })
}

const onInputCateVal = (val, index) => {
  emit('setGoodsStock', true)
  const currentValue = cateList.value[index]

  if (!currentValue.cateName) {
    ElMessage.warning('请输入规格名')
    return
  }
  const isRepeat = getIsRepeatCateList(val, index)
  if (isRepeat) {
    ElMessage.warning('规格值不可重复')
    return
  }
  const data = {
    cateValue: val
  }
  if (val) {
    currentValue.cateValueList.push(data)
  }
  currentValue.inputVisible = false
  currentValue.inputValue = ''

  nextTick(() => {
    generateCombinations(cateList.value)
  })
}

const onInputCateName = (attr, index) => {
  if (!attr.cateName) {
    ElMessage.warning('请输入规格名')
    return
  }
  const _list = cateList.value.map((item) => item?.cateName)
  if (_list.filter((item) => item === attr.cateName).length > 1) {
    ElMessage.warning('规格名不可重复')
    return
  }

  nextTick(() => {
    generateCombinations(cateList.value)
  })
}

const transformData = (input) => {
  return input.reduce((acc, item) => {
    acc[item.cateName] = item.cateValueList.map((item) => item.cateValue)
    return acc
  }, {})
}
const uploadPreviewButtonRef = reactive({})
const handleClose = (tag, index, index2) => {
  cateList.value[index].cateValueList.splice(index2, 1)
  nextTick(() => {
    generateCombinations(cateList.value)
  })
}

const generateCombinations = (val) => {
  const cloneVal = cloneDeep(val)
  const specs = transformData(cloneVal)
  const keys = Object.keys(specs)
  const combinations = []

  function helper(i, currentVals, currentIndices) {
    if (keys.length === 0) return
    if (i === keys.length) {
      combinations.push({
        cateValIndexs: currentIndices.join(','),
        cateVals: currentVals.join(','),
        currentStock: null,
        skuUrl: null,
        otherGoodsNo: null,
        skuBarcode: null
      })

      return
    }

    const key = keys[i]
    for (let j = 0; j < specs[key].length; j++) {
      currentVals[i] = specs[key][j]?.trim()
      currentIndices[i] = j
      helper(i + 1, currentVals, currentIndices)
    }
  }

  helper(0, [], [])

  combinations.forEach((item, index) => {
    uploadPreviewButtonRef[index]?.setFileList(null)
  })
  console.log('combinations', combinations)
  tableColumnList.value = {
    tableHeaderList: getTableHeaderList(cloneVal),
    tableBodyList: combinations
  }

  const cateList = cloneVal.map((item) => {
    return {
      ...item,
      cateName: item.cateName?.trim(),
      cateValueList: item.cateValueList.map((val) => val.cateValue?.trim())
    }
  })
  emit('update:modelValue', {
    cateList:
      cateList.length > 0
        ? cateList.map((item) => ({
            cateValueList: item.cateValueList,
            cateName: item.cateName
          }))
        : [],
    goodsSkuList: combinations
  })
}

defineExpose({
  setDefaultValue: (value) => {
    tableColumnList.value = {
      tableHeaderList: getTableHeaderList(value.cateList),
      tableBodyList: value.goodsSkuList
    }
    cateList.value = initCateList(value.cateList)
  }
})
</script>
<style lang="scss">
.goodssku-list .image-item {
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%);
}
</style>
<style lang="scss" scoped>
.flex {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24px;
  .goods-spec {
    text-align: right;
    line-height: 32px;
    padding: 0 12px 0 0;
    font-size: 14px;
    font-weight: 700;
    color: var(--el-text-color-regular);
  }
  .flex-1 {
    flex: 1;
  }
  &.flex-left {
    margin: 0;
  }

  .goods-spec .goods-spec-add {
    margin-right: 15px;
  }

  .goods-container .button-new-tag {
    padding-top: 0;
    padding-bottom: 0;
  }

  .goods-container .input-new-tag {
    width: 90px;
    margin-right: 10px;
    vertical-align: bottom;
  }

  .goods-container .el-tag {
    margin-right: 10px;
  }

  .goods-container .goods-content {
    margin-bottom: 10px;
    padding: 18px 18px 0;
    background-color: #f6f7fb;
  }
  .goods-container:last-child .goods-content {
    margin-bottom: 0;
  }

  .goods-content .goods-content-box {
    display: flex;
    align-items: center;
  }

  .goods-content-box .goods-content-left {
    flex: 1;
  }
}
.tag-flex {
  display: flex;
  align-items: center;
  span {
    margin-right: 4px;
  }
}
.check {
  position: absolute;
  right: 10px;
  top: 0;
}
</style>
