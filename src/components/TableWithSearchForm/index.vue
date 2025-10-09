<template>
  <div class="project-table">
    <div v-if="columns.filter((item) => item.searchType && item.search).length > 0 && hasSearch">
      <SearchForm
        ref="ruleFormRef"
        :columns="baseFormColumns"
        :is-expand="isExpand"
        :hasExpand="hasExpand"
        :showRow="showRow"
        :labelWidth="labelWidth"
        :rules="rules"
        :searchPaddingLeft="searchPaddingLeft"
        :span="span"
        :searchSpan="searchSpan"
        :loading="loading"
        :showExpand="showExpand"
        @onChange="onChange"
        @onSelectAutoList="onSelectAutoList"
        @submit="onSubmit"
        @reset="reset"
        @expand="isExpand = !isExpand"
      >
        <template #btn>
          <slot name="search"></slot>
        </template>
      </SearchForm>
    </div>
    <div class="center">
      <slot name="center"></slot>
    </div>
    <div class="bg">
      <div class="footer">
        <!-----------工具栏操作工具----------------->
        <div class="operator">
          <slot name="btn"></slot>
        </div>

        <slot name="header"></slot>
        <el-table
          v-loading="loading"
          class="table common-table"
          :data="data"
          :border="true"
          :resizable="resizable"
          :scrollbar-always-on="true"
          :row-key="rowKey"
          ref="tableRef"
          v-bind="tableAttr"
          :default-sort="defaultSortProps"
          @sort-change="(val) => emit('onSortTableChange', val)"
          @selection-change="(val) => emit('selection-change', val)"
          @select="(x, y) => emit('handleSelect', x, y)"
          @select-all="(x, y) => emit('handleSelectAll', x, y)"
        >
          <template v-for="item in baseTableFormColumns" :key="item.name">
            <template v-if="!item.column">
              <el-table-column
                v-if="item.slot"
                align="center"
                v-bind="{ ...item, ...{ prop: item.name } }"
              >
                <template v-if="item.info" #header>
                  <el-tooltip class="item" effect="dark" :content="item.info" placement="top">
                    <span class="flex">
                      {{ item.label }} <el-icon> <InfoFilled /></el-icon>
                    </span>
                  </el-tooltip>
                </template>
                <template #default="scope">
                  <slot
                    :name="item.name"
                    :label="item.label"
                    :row="scope.row || {}"
                    :index="scope.$index"
                  ></slot>
                </template>
              </el-table-column>
              <el-table-column
                v-else
                align="center"
                v-bind="{ ...item, ...{ prop: item.name } }"
                :formatter="showEmptyTable"
              >
                <template v-if="item.info" #header>
                  <el-tooltip class="item" effect="dark" :content="item.info" placement="top">
                    <el-icon> <InfoFilled /></el-icon>
                  </el-tooltip>
                </template>
                <template #default="scope">
                  <template v-if="item.unit && scope.row[item.name]">
                    {{ scope.row[item.name] }}{{ item.unit }}</template
                  >
                  <template v-if="item.hasPermi">
                    <div v-hasPermi="[`${item.hasPermi}`]">
                      {{ scope.row[item.name] || '-' }}
                    </div>
                  </template>
                </template>
              </el-table-column>
            </template>
            <template v-else>
              <slot :name="item.name"></slot>
            </template>
            <slot name="append"></slot>
          </template>
        </el-table>
      </div>
      <slot name="footer"></slot>
      <div class="pagination" v-if="hasPagination">
        <div class="left">
          <slot name="pagination"></slot>
        </div>
        <el-pagination
          :page-sizes="[10, 50, 100]"
          :background="true"
          :layout="layout"
          :current-page="pagination.pageNum"
          :page-size="pagination.pageSize"
          :total="total"
          :disabled="loading"
          prev-text="上一页"
          next-text="下一页"
          @size-change="(val) => emit('size-change', val)"
          @current-change="(val) => emit('page-change', val)"
          @prev-click="(val) => emit('prev-click', val)"
          @next-click="(val) => emit('next-click', val)"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import SearchForm from '@/components/SearchForm/index.vue'
import useTagsViewStore from '@/stores/useTagsView'
const tagsViewStore = useTagsViewStore()
import { onBeforeRouteLeave, useRoute } from 'vue-router'
import useCommonMixins from '@/hooks/useCommonMixins'
const { showEmptyTable } = useCommonMixins()
const route = useRoute()

const ruleFormRef = ref()
const tableRef = ref()

const emit = defineEmits([
  'reset',
  'onSubmit',
  'selection-change',
  'size-change',
  'page-change',
  'prev-click',
  'next-click',
  'onChange',
  'onSelectAutoList',
  'onSortTableChange',
  'handleSelect',
  'handleSelectAll'
])
let props = defineProps({
  columns: {
    type: Array,
    default: []
  },
  resizable: {
    type: Boolean,
    default: true
  },
  total: {
    type: Number
  },
  data: {
    type: Array,
    default: []
  },
  rowKey: {
    type: String,
    default: 'id'
  },
  layout: {
    type: String,
    default: 'total, sizes, prev, pager, next'
  },
  loading: {
    type: Boolean,
    default: false
  },
  searchPaddingLeft: {
    type: String
  },
  labelWidth: {
    type: String,
    default: ''
  },
  defaultSortProps: {
    type: Object,
    default: {}
  },
  rules: {
    type: Object,
    default: {}
  },
  pagination: {
    type: Object,
    default: {
      currentPage: 1,
      pageSize: 10
    }
  },
  showRow: {
    type: Number
  },
  span: {
    type: Number
  },
  searchSpan: {
    type: Number,
    default: 6
  },
  hasExpand: {
    type: Boolean
  },
  showExpand: {
    type: Boolean,
    default: true
  },
  tableAttr: {
    type: Object,
    default: {}
  },
  hasPagination: {
    type: Boolean,
    default: true
  },
  hasSearch: {
    type: Boolean,
    default: true
  },
  border: {
    type: Boolean,
    default: false
  },
  hasPaginationCheckAll: {
    type: Boolean,
    default: false
  }
})
const onChange = (name, v, config) => {
  emit('onChange', name, v, config)
}
const onSelectAutoList = (name, v, type) => {
  emit('onSelectAutoList', name, v, type)
}
// 过滤调需要进行搜索选择的
const baseFormColumns = computed(() => {
  return props.columns.filter((item) => item.searchType && item.search)
})
// 过滤表格展示字段
const baseTableFormColumns = computed(() => {
  return props.columns.filter((item) => !item.hidden)
})

const isExpand = ref(false)

const onSubmit = () => {
  emit('onSubmit')
}

const reset = (formEl) => {
  tableRef.value?.clearSelection()
  emit('reset')
}

onBeforeRouteLeave(() => {
  if (!tagsViewStore.cachedViews.includes(route?.name)) {
    ruleFormRef.value?.reset()
  }
})

defineExpose({
  clearSelection: () => {
    tableRef.value?.clearSelection()
  },
  toggleRowSelection: (v, isSelect) => {
    tableRef.value?.toggleRowSelection(v, isSelect)
  },
  resetForm: () => {
    ruleFormRef.value?.reset()
  }
})
</script>
<style scoped lang="scss">
.edit-input {
  padding-right: 100px;
}
.cancel-btn {
  position: absolute;
  right: 15px;
  top: 10px;
}
.project-table {
  width: 100%;
  display: flex;
  flex-direction: column;

  .bg {
    background-color: #fff;
    padding-bottom: 16px;
  }
  .footer {
    flex: 1;
    display: flex;
    padding: 16px 16px 0;
    flex-direction: column;
    border-radius: 4px;
    overflow: hidden;
    background: white;

    .table {
      position: relative;
    }
  }
  ::v-deep {
    .el-table__header th {
      font-size: 15px;
      font-weight: 700;
      color: #252525;
    }
  }
  .pagination {
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 20px 0;
    box-sizing: border-box;
    position: relative;
    .left {
      position: absolute;
      left: 30px;
      top: 50%;
      transform: translateY(-50%);
      z-index: 1000;
    }
  }
}
</style>
<style lang="scss">
.project-table .operator .el-button {
  margin-bottom: 15px;
}
.project-table .flex .el-button.is-link {
  padding: 10px;
}
.project-table .flex .el-button + .el-button {
  margin: 0;
}
</style>
