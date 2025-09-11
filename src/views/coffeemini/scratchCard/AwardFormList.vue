<template>
  <el-table
    :data="flattenedAwards"
    border
    style="width: 100%"
    :span-method="mergeAwardCells"
    :row-key="(row) => row.awardIndex + '-' + (row.itemIndex ?? '')"
  >
    <el-table-column label="奖项等级" prop="awardLevel">
      <template #default="{ row }">
        <el-form-item
          label=""
          label-width="0"
          :prop="`awardsList[${row.awardIndex}].awardLevel`"
          :rules="[{ required: true, message: '请选择奖项等级', trigger: 'change' }]"
        >
          <el-select
            :model-value="levelMap[awards[row.awardIndex].awardLevel]"
            placeholder="请选择奖项等级"
            :disabled="type === 'edit'"
            @change="
              (val) => {
                awards[row.awardIndex].awardLevel = val
                updateAwards()
              }
            "
          >
            <el-option
              v-for="(label, value) in levelMap"
              :key="value"
              :label="label"
              :value="value"
              :disabled="
                usedAwardLevels.includes(value) && awards[row.awardIndex].awardLevel !== value
              "
            />
          </el-select>
        </el-form-item>
      </template>
    </el-table-column>

    <el-table-column label="奖项类型" prop="awardType">
      <template #default="{ row }">
        <el-radio-group
          :model-value="awards[row.awardIndex]?.awardType"
          :disabled="type === 'edit'"
          @change="
            (val) => {
              awards[row.awardIndex].awardType = val
              updateAwards()
            }
          "
        >
          <el-radio :value="0">实物</el-radio>
          <el-radio :value="1">祝福语</el-radio>
        </el-radio-group>
      </template>
    </el-table-column>

    <el-table-column label="奖项数量" prop="awardNum">
      <template #default="{ row }">
        <el-form-item
          label=""
          label-width="0"
          :prop="`awardsList[${row.awardIndex}].awardNum`"
          :rules="[{ required: true, message: '请输入数量', trigger: 'change' }]"
        >
          <el-input
            :model-value="awards[row.awardIndex]?.awardNum"
            placeholder="请输入数量"
            :disabled="type === 'edit'"
            @input="
              (val) => {
                awards[row.awardIndex].awardNum = val
                numberFn({
                  data: awards[row.awardIndex],
                  name: 'awardNum',
                  isInt: true
                })

                updateAwards()
              }
            "
          />
        </el-form-item>
      </template>
    </el-table-column>

    <el-table-column label="商品名称" prop="exchangeGoodsName">
      <template #default="{ row }">
        <template v-if="awards[row.awardIndex]?.awardType === 0">
          <el-form-item
            label=""
            label-width="0"
            required
            :prop="`awardsList[${row.awardIndex}].awardGoodsList[${row.itemIndex}].exchangeGoodsName`"
            :rules="[{ required: true, message: '输入商品名称', trigger: 'blur' }]"
          >
            <el-input
              :model-value="awards[row.awardIndex].awardGoodsList[row.itemIndex]?.exchangeGoodsName"
              placeholder="输入商品名称"
              @input="
                (val) => {
                  awards[row.awardIndex].awardGoodsList[row.itemIndex].exchangeGoodsName = val
                  updateAwards()
                }
              "
            />
          </el-form-item>
        </template>
        <template v-else>-</template>
      </template>
    </el-table-column>

    <el-table-column label="商品售价" prop="exchangeGoodsPrice">
      <template #default="{ row }">
        <template v-if="awards[row.awardIndex]?.awardType === 0">
          <el-form-item
            label=""
            label-width="0"
            required
            :prop="`awardsList[${row.awardIndex}].awardGoodsList[${row.itemIndex}].exchangeGoodsPrice`"
            :rules="[{ required: true, message: '输入商品名称', trigger: 'blur' }]"
          >
            <el-input
              :model-value="
                awards[row.awardIndex].awardGoodsList[row.itemIndex]?.exchangeGoodsPrice
              "
              placeholder="输入售价"
              @input="
                (val) => {
                  awards[row.awardIndex].awardGoodsList[row.itemIndex].exchangeGoodsPrice = val
                  numberFn({
                    data: awards[row.awardIndex].awardGoodsList[row.itemIndex],
                    name: 'exchangeGoodsPrice'
                  })
                  updateAwards()
                }
              "
            />
          </el-form-item>
        </template>
        <template v-else>-</template>
      </template>
    </el-table-column>

    <el-table-column label="商品成本价" prop="exchangeSupPrice">
      <template #default="{ row }">
        <template v-if="awards[row.awardIndex]?.awardType === 0">
          <el-form-item
            label=""
            label-width="0"
            required
            :prop="`awardsList[${row.awardIndex}].awardGoodsList[${row.itemIndex}].exchangeSupPrice`"
            :rules="[{ required: true, message: '输入商品名称', trigger: 'blur' }]"
          >
            <el-input
              :model-value="awards[row.awardIndex].awardGoodsList[row.itemIndex]?.exchangeSupPrice"
              placeholder="输入成本价"
              @input="
                (val) => {
                  awards[row.awardIndex].awardGoodsList[row.itemIndex].exchangeSupPrice = val
                  numberFn({
                    data: awards[row.awardIndex].awardGoodsList[row.itemIndex],
                    name: 'exchangeSupPrice'
                  })
                  updateAwards()
                }
              "
            />
          </el-form-item>
        </template>
        <template v-else>-</template>
      </template>
    </el-table-column>

    <el-table-column label="祝福语" prop="awardBlessingWords" width="250">
      <template #default="{ row }">
        <template v-if="awards[row.awardIndex]?.awardType === 1">
          <el-form-item
            label=""
            label-width="0"
            required
            :prop="`awardsList[${row.awardIndex}].awardBlessingWords`"
            :rules="[{ required: true, message: '输入商品名称', trigger: 'blur' }]"
          >
            <el-input
              type="textarea"
              :model-value="awards[row.awardIndex]?.awardBlessingWords"
              placeholder="请输入祝福语"
              :disabled="type === 'edit'"
              @input="
                (val) => {
                  awards[row.awardIndex].awardBlessingWords = val
                  updateAwards()
                }
              "
            />
          </el-form-item>
        </template>
        <template v-else>-</template>
      </template>
    </el-table-column>
    <el-table-column label="操作" width="100">
      <template #default="{ row }">
        <el-button
          :disabled="awards[row.awardIndex]?.awardGoodsList.length === 1 && type === 'edit'"
          icon="delete"
          circle
          type="danger"
          @click="removeItem(row)"
        />
        <el-button
          v-if="awards[row.awardIndex]?.awardType === 0"
          icon="plus"
          circle
          type="primary"
          @click="addItem(row.awardIndex)"
        />
      </template>
    </el-table-column>
  </el-table>

  <el-button
    type="primary"
    @click="addAward"
    style="margin-top: 16px"
    :disabled="allAwardLevelsUsed || type === 'edit' || awards.length === allLevels.length"
  >
    新增奖项
  </el-button>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { ref, computed, watch } from 'vue'
import { levelMap } from '@/apis/coffeemini/scratchCard'

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => []
  },
  type: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:modelValue', 'updateTotalAwardNum'])

const tableKey = ref(0)
const awards = ref(JSON.parse(JSON.stringify(props.modelValue)))

watch(
  () => props.modelValue,
  (val) => {
    awards.value = JSON.parse(JSON.stringify(val || []))
  },
  { deep: true, immediate: true }
)

const updateAwards = () => {
  emit('update:modelValue', awards.value)
  emit('updateTotalAwardNum')
  tableKey.value++
}

const usedAwardLevels = computed(() =>
  awards.value.map((item) => item.awardLevel).filter((v) => v !== null)
)

const flattenedAwards = computed(() => {
  return awards.value.flatMap((award, awardIndex) => {
    const base = {
      awardIndex,
      awardLevel: award.awardLevel,
      awardType: award.awardType,
      awardNum: award.awardNum
    }

    if (award.awardType === 0) {
      return award.awardGoodsList.map((item, itemIndex) => ({
        ...base,
        itemIndex,
        exchangeGoodsName: item.exchangeGoodsName,
        exchangeGoodsPrice: item.exchangeGoodsPrice,
        exchangeSupPrice: item.exchangeSupPrice
      }))
    } else {
      return [
        {
          ...base,
          awardBlessingWords: award.awardBlessingWords
        }
      ]
    }
  })
})

const mergeAwardCells = ({ rowIndex, column }) => {
  const current = flattenedAwards.value[rowIndex]
  const currentAwardIndex = current.awardIndex
  const rowsInGroup = flattenedAwards.value.filter((r) => r.awardIndex === currentAwardIndex)
  const firstIndex = flattenedAwards.value.findIndex((r) => r.awardIndex === currentAwardIndex)

  if (['awardLevel', 'awardType', 'awardNum'].includes(column.property)) {
    if (rowIndex === firstIndex) {
      return { rowspan: rowsInGroup.length, colspan: 1 }
    } else {
      return { rowspan: 0, colspan: 0 }
    }
  }
}

// 添加商品
const addItem = (awardIndex) => {
  const award = awards.value[awardIndex]
  award.awardGoodsList.push({
    exchangeGoodsName: '',
    exchangeGoodsPrice: '',
    exchangeSupPrice: ''
  })
  updateAwards()
}

// 删除商品或祝福语
const removeItem = (row) => {
  const award = awards.value[row.awardIndex]
  if (row.awardType === 0) {
    award.awardGoodsList.splice(row.itemIndex, 1)
    if (award.awardGoodsList.length === 0) {
      awards.value.splice(row.awardIndex, 1)
    }
  } else {
    award.awardBlessingWords = ''
  }

  updateAwards()
}

// 新增奖项
const allLevels = Object.keys(levelMap).map(Number)
const existingLevels = computed(() => awards.value.map((a) => a.awardLevel))
const availableLevels = computed(() =>
  allLevels.filter((lvl) => !existingLevels.value.includes(lvl))
)
const allAwardLevelsUsed = computed(() => availableLevels.value.length === 0)

const addAward = () => {
  if (allAwardLevelsUsed.value) {
    ElMessage.error('所有奖项等级都已存在，不能新增更多奖项')
    return
  }

  awards.value.push({
    awardLevel: null,
    awardType: 0,
    awardNum: 1,
    awardGoodsList: [
      {
        exchangeGoodsName: '',
        exchangeGoodsPrice: '',
        exchangeSupPrice: ''
      }
    ],
    awardBlessingWords: ''
  })
  updateAwards()
}
</script>
