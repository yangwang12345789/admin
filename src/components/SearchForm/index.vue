<template>
  <div class="search-form">
    <el-form
      ref="ruleFormRef"
      :inline="true"
      :label-position="'right'"
      :model="formParams"
      class="form-inline"
      :labelWidth="labelWidth"
      :rules="rules"
    >
      <el-row
        :class="{ 'not-show': hasExpand && !isExpand }"
        :gutter="gutterWidth"
        :style="hasExpand && !isExpand ? `height: ${48 * showRow}px;` : ''"
      >
        <el-col
          v-for="item in columns"
          :key="item.name"
          :xs="24"
          :sm="item.span ? 24 : 12"
          :md="item.span ? 24 : 12"
          :lg="item.span ? item.span : 8"
          :xl="item.lgspan ? item.lgspan : item.span ? item.span : 6"
          v-hasPermi="item.hasPermi ? [`${item.hasPermi}`] : true"
        >
          <BaseFormItem
            :key="item.name"
            v-model="item.value"
            :config="item"
            :placeholder="
              item.attr?.placeholder
                ? item.attr.placeholder
                : item.searchType === 'input'
                  ? `请输入${item.label}`
                  : `请选择${item.label}`
            "
            @onSubmit="onSubmit"
            @change="onChange"
            @onSelectAutoList="onSelectAutoList"
            :labelWidth="labelWidth"
          />
        </el-col>
        <el-col
          v-if="!hasExpand"
          :xs="24"
          :sm="12"
          :md="12"
          :lg="6"
          :xl="searchSpan"
          :style="`padding-left:${searchPaddingLeft ? searchPaddingLeft : labelWidth}`"
          class="search-btn"
        >
          <el-button type="primary" size="small" icon="search" :disabled="loading" @click="onSubmit"
            >搜索</el-button
          >
          <el-button @click="resetForm" size="small" icon="refresh" :disabled="loading"
            >重置</el-button
          >
          <slot name="search"></slot>
        </el-col>
      </el-row>
    </el-form>
    <div class="collapse-btn" :class="isExpand ? 'expand' : 'no-expand'">
      <template v-if="hasExpand">
        <el-button type="primary" size="small" icon="search" @click="onSubmit" :disabled="loading"
          >搜索</el-button
        >
        <el-button @click="resetForm" size="small" icon="refresh" :disabled="loading"
          >重置</el-button
        >
      </template>
      <el-button
        class="no-padding expand-btn"
        v-if="hasExpand && showExpand"
        link
        type="primary"
        @click="onExpand"
      >
        {{ isExpand ? '折叠' : '展开' }}
        <el-icon>
          <arrow-down v-if="!isExpand" />
          <arrow-up v-else />
        </el-icon>
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, nextTick, onBeforeUnmount } from 'vue'
import BaseFormItem from './components/BaseFormItem.vue'

let props = defineProps({
  // 宽度
  labelWidth: {
    default: '100px'
  },
  span: {
    type: Number
  },
  searchSpan: {
    type: Number
  },
  gutterWidth: {
    type: Number,
    default: 0
  },
  showRow: {
    type: Number,
    default: 1
  },
  columns: {
    type: Array,
    default: []
  },
  isExpand: {
    type: Boolean,
    default: false
  },
  showExpand: {
    type: Boolean,
    default: true
  },
  loading: {
    type: Boolean,
    default: false
  },
  rules: {
    type: Object,
    default: {}
  },
  hasExpand: {
    type: Boolean,
    default: false
  },
  searchPaddingLeft: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['submit', 'reset', 'expand', 'onChange', 'onSelectAutoList'])
const formParams = reactive({})
const ruleFormRef = ref()

const onSelectAutoList = (name, v, type) => {
  emit('onSelectAutoList', name, v, type)
}
const onExpand = () => {
  emit('expand')
}

// 获取参数进行组装为 obj
const onSubmit = () => {
  emit('submit')
}

const onChange = (name, v, config) => {
  emit('onChange', name, v, config)
}

// 重置
const resetForm = () => {
  ruleFormRef.value?.resetFields()

  nextTick(() => {
    const keys = Object.keys(formParams)
    keys.forEach((key) => {
      let itemColums = props.columns.find((item) => item.name === key)
      itemColums.value = formParams[key]
    })
    emit('reset')
  })
}

defineExpose({
  reset: resetForm
})
onBeforeUnmount(() => {
  resetForm()
})
</script>

<style lang="scss" scoped>
.search-form {
  display: flex;
  justify-content: space-between;
  padding: 16px 16px 0 16px;
  margin-bottom: 12px;
  border-radius: 4px;
  background: white;
  box-shadow: 0 0 12px rgb(0 0 0 / 5%);
  .form-inline {
    flex: 1;
  }
  .el-form--inline .el-form-item {
    width: 100%;
    margin-right: 10px;
  }
  .collapse-btn {
    margin-left: 16px;
    display: flex;
    &.no-expand {
      align-items: flex-end;
      padding-bottom: 18px;
    }
    &.expand {
      align-items: flex-end;
      margin-bottom: 20px;
    }
  }
  .expand-btn {
    line-height: 24px;
  }
  .search-btn {
    margin-bottom: 16px;
    flex-wrap: nowrap;
    word-break: keep-all;
    flex-shrink: 0;
    display: flex;
  }
  .not-show {
    overflow: hidden;
  }
}
</style>
<style lang="scss">
.form-inline {
  .el-form-item__label {
    font-weight: normal !important;
  }
}
.collapse-btn,
.search-btn {
  .el-button {
    margin-top: 4px;
  }
}

.search-form {
  .el-checkbox {
    margin-right: 10px;
  }
}
</style>
