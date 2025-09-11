<template>
  <el-table :data="tableData" border :span-method="spanMethod" ref="table">
    <!-- 方案名称 -->
    <el-table-column label="方案名称" prop="schemeName" align="center"></el-table-column>

    <!-- 商品编号 -->
    <el-table-column label="商品编号" prop="goodsNo"></el-table-column>

    <!-- 商品名称 -->
    <el-table-column label="商品名称" prop="goodsName"></el-table-column>

    <!-- 销售价格 -->
    <el-table-column label="销售价格" prop="schemeSalesPrice" align="center"></el-table-column>

    <!-- 删除按钮 -->
    <el-table-column label="操作" width="120" align="center">
      <template #default="{ row, $index }">
        <!-- 判断该方案下商品数量是否大于1，若是，显示删除按钮 -->
        <el-button
          v-if="row.goodsDTOList.length > 1"
          type="danger"
          size="small"
          @click="deleteGoods(row, $index)"
        >
          删除
        </el-button>
      </template>
    </el-table-column>
  </el-table>
</template>

<script>
import { defineComponent } from 'vue'
import { ElTable, ElTableColumn, ElButton } from 'element-plus'
import { flattenSchemeData } from '@/apis/project/order'

export default defineComponent({
  components: {
    ElTable,
    ElTableColumn,
    ElButton
  },
  data() {
    return {
      schemeDTOList: [
        {
          projectSchemeId: 4,
          projectId: 14,
          schemeName: 'sss',
          schemeNum: 10,
          schemeSalesPrice: 1000.0,
          schemeDetail: 'sss',
          schemeRemark: null,
          boxNo: '',
          schemeCostPrice: 0.0,
          schemeInPrice: null,
          createBy: null,
          updateBy: null,
          goodsDTOList: [
            {
              projectGoodsId: 5,
              projectSchemeId: 4,
              projectId: 14,
              goodsId: null,
              goodsNo: null,
              goodsName: null,
              goodsNum: 0,
              sendType: 1,
              initMtSupPrice: null,
              initOneSupPrice: null,
              spuMtSupPrice: null,
              spuMtCostPrice: null,
              spuOneSupPrice: null,
              spuOneCostPrice: null,
              spuTaxValue: null,
              deliveryContent: null,
              supId: null,
              supName: null,
              cgName: null,
              remark: null,
              createBy: null,
              updateBy: null
            },
            {
              projectGoodsId: 6,
              projectSchemeId: 4,
              projectId: 14,
              goodsId: 57,
              goodsNo: 'B2-57',
              goodsName: '上海牌咖啡电子兑换券',
              goodsNum: 1,
              sendType: 1,
              initMtSupPrice: 128.0,
              initOneSupPrice: 158,
              spuMtSupPrice: 128.0,
              spuMtCostPrice: 128.0,
              spuOneSupPrice: 158.0,
              spuOneCostPrice: 158.0,
              spuTaxValue: 13,
              deliveryContent: null,
              supId: 2,
              supName: '舒克资本控股集团股份有限公司',
              cgName: '王颖怡',
              remark: null,
              createBy: null,
              updateBy: null
            }
          ]
        },
        {
          projectSchemeId: 5,
          projectId: 14,
          schemeName: 'bbb',
          schemeNum: 10,
          schemeSalesPrice: 6000.0,
          schemeDetail: 'bbb',
          schemeRemark: null,
          boxNo: '',
          schemeCostPrice: 0.0,
          schemeInPrice: null,
          createBy: null,
          updateBy: null,
          goodsDTOList: [
            {
              projectGoodsId: 7,
              projectSchemeId: 5,
              projectId: 14,
              goodsId: null,
              goodsNo: null,
              goodsName: null,
              goodsNum: 0,
              sendType: 1,
              initMtSupPrice: null,
              initOneSupPrice: null,
              spuMtSupPrice: null,
              spuMtCostPrice: null,
              spuOneSupPrice: null,
              spuOneCostPrice: null,
              spuTaxValue: null,
              deliveryContent: null,
              supId: null,
              supName: null,
              cgName: null,
              remark: null,
              createBy: null,
              updateBy: null
            },
            {
              projectGoodsId: 8,
              projectSchemeId: 5,
              projectId: 14,
              goodsId: 57,
              goodsNo: 'B2-57',
              goodsName: '上海牌咖啡电子兑换券',
              goodsNum: 1,
              sendType: 1,
              initMtSupPrice: 128.0,
              initOneSupPrice: 158,
              spuMtSupPrice: 128.0,
              spuMtCostPrice: 128.0,
              spuOneSupPrice: 158.0,
              spuOneCostPrice: 158.0,
              spuTaxValue: 13,
              deliveryContent: null,
              supId: 2,
              supName: '舒克资本控股集团股份有限公司',
              cgName: '王颖怡',
              remark: null,
              createBy: null,
              updateBy: null
            },
            {
              projectGoodsId: 9,
              projectSchemeId: 5,
              projectId: 14,
              goodsId: 50,
              goodsNo: 'A2-50',
              goodsName:
                'test021106-test021106test021106test021106test021106test021106test021106test021106test021106test021106',
              goodsNum: 1,
              sendType: 1,
              initMtSupPrice: 100.0,
              initOneSupPrice: 100,
              spuMtSupPrice: 100.0,
              spuMtCostPrice: 103.67,
              spuOneSupPrice: 100.0,
              spuOneCostPrice: 103.67,
              spuTaxValue: 9,
              deliveryContent: null,
              supId: 2,
              supName: '舒克资本控股集团股份有限公司',
              cgName: '王颖怡',
              remark: null,
              createBy: null,
              updateBy: null
            }
          ]
        }
      ],
      tableData: []
    }
  },
  created() {
    this.tableData = flattenSchemeData(this.schemeDTOList)
  },
  methods: {
    // span-method 用来设置合并单元格的行数
    spanMethod({ rowIndex, columnIndex }) {
      const row = this.tableData[rowIndex]
      const column = this.$refs.table.columns[columnIndex]

      // 合并 "方案名称" 和 "销售价格" 列
      if (column.property === 'schemeName' || column.property === 'schemeSalesPrice') {
        const currentRow = this.tableData[rowIndex]
        const previousRow = this.tableData[rowIndex - 1]

        // 如果当前行和上一行的 projectSchemeId 相同，表示它们属于同一个方案，应该合并
        if (rowIndex > 0 && currentRow.projectSchemeId === previousRow.projectSchemeId) {
          return { rowspan: 0, colspan: 0 } // 不显示，合并
        }

        // 否则，显示该行并设置 rowspan
        const rowspan = this.getRowSpan(row.projectSchemeId)
        return { rowspan, colspan: 1 }
      }

      // 对于其他列 (如商品编号、商品名称、销售价格)，不进行合并
      return { rowspan: 1, colspan: 1 }
    },

    // 获取每个 projectSchemeId 的 rowSpan
    getRowSpan(projectSchemeId) {
      return this.tableData.filter((item) => item.projectSchemeId === projectSchemeId).length
    },

    // 删除商品
    deleteGoods(row, index) {
      // 删除当前商品
      row.goodsDTOList.splice(index, 1)

      // 如果方案下商品已为空，则删除该方案
      if (row.goodsDTOList.length === 0) {
        const schemeIndex = this.tableData.findIndex(
          (item) => item.projectSchemeId === row.projectSchemeId
        )
        this.tableData.splice(schemeIndex, 1)
      }
    }
  }
})
</script>
