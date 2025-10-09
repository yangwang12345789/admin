<template>
  <div class="project-table tab-table">
    <template v-if="baseFormColumns.length > 0">
      <SearchForm
        ref="ruleFormRef"
        :columns="baseFormColumns"
        :is-expand="isExpand"
        :hasExpand="hasExpand"
        :showRow="showRow"
        :labelWidth="labelWidth"
        :rules="rules"
        :searchSpan="searchSpan"
        :searchPaddingLeft="searchPaddingLeft"
        :loading="loading"
        :showExpand="showExpand"
        @onChange="onChange"
        @onSelectAutoList="onSelectAutoList"
        @submit="onSubmit"
        @reset="reset"
        @expand="isExpand = !isExpand"
      />
    </template>

    <!----------底部---------------------->
    <div class="footer">
      <!-----------工具栏操作工具----------------->
      <div class="operator">
        <slot name="btn"></slot>
      </div>
      <el-tabs type="border-card" :model-value="tabActiveName" @tab-click="handleTabClick">
        <el-tab-pane
          v-for="item in tabsOptions"
          :name="item.name"
          :key="item.name"
          :label="item.label"
        >
          <template #label>
            {{
              !isEmpty(tabsData) && tabsData[item.name] > 0
                ? item.label + `(${tabsData[item.name]})`
                : item.label
            }}
            <template v-if="item.info">
              <el-tooltip class="item" effect="dark" :content="item.info" placement="top">
                <el-icon> <InfoFilled /></el-icon>
              </el-tooltip>
            </template>
          </template>
          <el-table
            :ref="(e) => setTableRef(e, item.name)"
            v-loading="loading"
            class="table common-table"
            :data="data"
            :border="true"
            :resizable="resizable"
            :scrollbar-always-on="true"
            :row-key="rowKey"
            :row-class-name="tableRowClassName"
            :default-sort="defaultSortProps"
            :max-height="maxHeight"
            v-bind="tableAttr"
            :highlight-current-row="true"
            @select="(x, y) => emit('handleSelect', x, y)"
            @select-all="(x, y) => emit('handleSelectAll', x, y)"
            @sort-change="(val) => emit('onSortTableChange', val)"
            @selection-change="(val) => emit('selection-change', val)"
          >
            <template v-for="item in baseTableFormColumns" :key="item.name">
              <template v-if="!item.column">
                <template v-if="item.slot">
                  <el-table-column 
                    align="center"  v-bind="{ ...item, ...{ prop: item.name } }" >
                    <template #header v-if="item.info">
                      <el-tooltip class="item" effect="dark" :content="item.info" placement="top">
                        <span class="flex">
                          {{ item.label }} <el-icon> <InfoFilled /></el-icon>
                        </span>
                      </el-tooltip>
                    </template>
                    <template #default="scope">
                      <slot
                        :name="item.name"
                        :item="item"
                        :label="item.label"
                        :row="scope.row"
                        :index="scope.$index"
                        :scope="scope"
                      ></slot>
                    </template>
                  </el-table-column>
                </template>
                <template v-else>
                  <el-table-column
                    align="center"
                    :prop="item.name"
                    v-bind="item"
                    :formatter="showEmptyTable"
                  >
                    <template v-if="item.info" #header>
                      <el-tooltip class="item" effect="dark" :content="item.info" placement="top">
                        <span class="flex">
                          {{ item.label }} <el-icon> <InfoFilled /></el-icon>
                        </span>
                      </el-tooltip>
                    </template>
                    <template #default="scope">
                      <template v-if="item.unit">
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
              </template>
              <template v-else>
                <slot :name="item.name"></slot>
              </template>
              <slot name="append"></slot>
            </template>
          </el-table>
          <div class="pagination" v-if="hasPagination">
            <div class="left">
              <slot name="pagination"></slot>
            </div>
            <el-pagination
              :page-sizes="[10, 50, 100]"
              :background="true"
              class="pagination"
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
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import SearchForm from '@/components/SearchForm/index.vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute } from 'vue-router'
import useTagsViewStore from '@/stores/useTagsView'
import useCommonMixins from '@/hooks/useCommonMixins'
import { isEmpty } from 'lodash'

const { showEmptyTable } = useCommonMixins()
const tagsViewStore = useTagsViewStore()
const route = useRoute()

const ruleFormRef = ref()
const emit = defineEmits([
  'reset',
  'onSubmit',
  'selection-change',
  'size-change',
  'page-change',
  'prev-click',
  'next-click',
  'tabClick',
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
  searchSpan: {
    type: Number,
    default: 6
  },
  maxHeight: {
    type: Number
  },
  searchPaddingLeft: {
    type: String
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
  loading: {
    type: Boolean,
    default: false
  },
  rowKey: {
    type: String,
    default: 'id'
  },
  tableAttr: {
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
  layout: {
    type: String,
    default: 'total, sizes, prev, pager, next'
  },
  hasPagination: {
    type: Boolean,
    default: true
  },
  tabsOptions: {
    type: Array,
    default: []
  },
  defaultSortProps: {
    type: Object,
    default: {}
  },
  selectTableRow: {
    type: Object,
    default: {}
  },
  tabsData: {
    type: Object,
    default: {}
  },
  tabActiveName: {
    type: String,
    default: ''
  },
  hasExpand: {
    type: Boolean,
    default: false
  },
  showRow: {
    type: Number,
    default: 1
  },
  showExpand: {
    type: Boolean,
    default: true
  },
  labelWidth: {
    type: String
  },
  rules: {
    type: Object,
    default: {}
  },
  tableRowClassName: {
    type: Function,
    default: () => {}
  }
})
const tableRef = ref({})
const setTableRef = (el, name) => {
  if (el) {
    tableRef.value[name] = el
  }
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
const onChange = (name, v, config) => {
  emit('onChange', name, v, config)
}
const onSelectAutoList = (name, v, type) => {
  emit('onSelectAutoList', name, v, type)
}
const onSubmit = () => {
  emit('onSubmit')
}

const reset = () => {
  tableRef.value[props.tabActiveName]?.clearSelection()
  emit('reset')
}

const handleTabClick = (e) => {
  emit('tabClick', e)
}

onBeforeRouteLeave(() => {
  if (!tagsViewStore.cachedViews.includes(route?.name)) {
    ruleFormRef.value?.reset()
  }
})

defineExpose({
  clearSelection: () => {
    tableRef.value[props.tabActiveName].clearSelection()
  },
  toggleRowSelection: (v, isSelect) => {
    tableRef.value[props.tabActiveName].toggleRowSelection(v, isSelect)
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

  .footer {
    flex: 1;
    display: flex;
    padding: 16px;
    flex-direction: column;
    border-radius: 4px;
    overflow: hidden;
    background: white;
    min-height: 300px;

    .table {
      position: relative;
      flex: 1;
      min-height: 400px;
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
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      z-index: 1000;
    }
  }
  ::v-deep {
    .el-table__header th {
      font-size: 15px;
      font-weight: 700;
      color: #252525;
    }
  }
}
</style>
<style lang="scss">
.project-table .el-tabs--border-card > .el-tabs__content {
  min-height: 500px;
}
.project-table .operator .el-button {
  margin-bottom: 15px;
}
.project-table .flex .el-button.is-link {
  padding: 10px;
}
.project-table .flex .el-button + .el-button {
  margin: 0;
}
.project-table .el-table__body .el-table__row--level-1 {
  background-color: #f0f9eb;
}
.project-table .el-table--border::before,
.project-table .el-table--border::after {
  height: 0;
}
</style>
