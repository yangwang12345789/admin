<template>
  <el-dialog
    :align-center="true"
    :title="
      type === 'view'
        ? '查看变更项目商品'
        : type === 'edit'
          ? '修改变更项目商品'
          : '审核变更项目商品'
    "
    :model-value="modelValue"
    width="80%"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="150px">
      <template v-if="form.applyType === 2">
        <el-form-item label="项目名称" prop="projectName">
          <Input v-model="form.projectName" placeholder="请输入项目名称" :disabled="true" />
        </el-form-item>

        <el-form-item label="项目编号" prop="projectNo">
          <Input v-model="form.projectNo" placeholder="请输入项目编号" :disabled="true" />
        </el-form-item>
        <template v-if="[0, 3].includes(form.businessType)">
          <el-form-item label="礼券ID" prop="boxNo">
            <Input v-model="form.boxNo" placeholder="请输入礼券ID" :disabled="true" />
          </el-form-item>
        </template>

        <el-form-item label="方案名称" prop="needParcelName">
          <Input
            v-model="form.needParcelName"
            type="textarea"
            :autosize="true"
            placeholder="请输入方案名称"
            :disabled="true"
            :showWordLimit="false"
          />
        </el-form-item>

        <el-form-item label="方案明细" prop="schemeDetail">
          <Input
            v-model="form.schemeDetail"
            type="textarea"
            :rows="3"
            placeholder="请输入方案明细"
            :disabled="true"
          />
        </el-form-item>

        <el-divider content-position="center">当前项目商品信息</el-divider>

        <el-table
          :scrollbar-always-on="true"
          :data="form.beforeChangeProjectNeedGoodsList"
          :border="true"
          class="project_goods_list_wrap"
        >
          <el-table-column
            prop="goodsSerialNumber"
            label="方案明细序列号"
            align="center"
            width="120"
          />
          <el-table-column prop="goodsNo" label="商品编码" align="center" width="130" />
          <el-table-column prop="goodsName" label="商品库商品" align="center" width="180" />
          <el-table-column prop="goodsNum" label="单份数量" align="center" width="80" />
          <el-table-column
            label="单份集采结算价(转换前,不含运)"
            align="center"
            width="220"
            v-if="[1, 2].includes(form.businessType)"
            key="groupBuyingPrice2"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput:
                    Number(scope.row.groupBuyingPrice) > Number(scope.row.spuGroupBuyingPrice),
                  greenInput:
                    Number(scope.row.groupBuyingPrice) < Number(scope.row.spuGroupBuyingPrice),
                  '': Number(scope.row.groupBuyingPrice) == Number(scope.row.spuGroupBuyingPrice)
                }"
              >
                {{ scope.row.groupBuyingPrice }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="groupCostPrice"
            label="单份集采成本价(转换后)"
            align="center"
            width="220"
            v-if="[1, 2].includes(form.businessType)"
            key="groupCostPrice2"
          />
          <el-table-column
            prop="goodsInPrice"
            label="单份一件代发结算价(转换前)"
            align="center"
            width="220"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="goodsInPrice2"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput: Number(scope.row.goodsInPrice) > Number(scope.row.spuGoodsInprice),
                  greenInput: Number(scope.row.goodsInPrice) < Number(scope.row.spuGoodsInprice),
                  '': Number(scope.row.goodsInPrice) == Number(scope.row.spuGoodsInprice)
                }"
              >
                {{ scope.row.goodsInPrice }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="costPrice"
            label="单份一件代发成本价(转换后)"
            align="center"
            width="220"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="costPrice2"
          />
          <el-table-column prop="goodsTaxPoint" label="税点" align="center" width="55" />
          <el-table-column prop="supName" label="供应商" align="center" width="160">
            <template #default="scope">
              <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
            </template>
          </el-table-column>
          <el-table-column prop="cgName" label="采购员" align="center" width="80" />
          <el-table-column label="发货内容" align="center" width="200">
            <template #default="scope">
              <p class="ell" @click="handleGoodsRemark(scope.row.goodsRemark, '发货内容')">
                {{ scope.row.goodsRemark }}
              </p>
            </template>
          </el-table-column>
          <el-table-column label="采购备注" align="center" width="160">
            <template #default="scope">
              <p style="white-space: pre-wrap">{{ scope.row.remark }}</p>
            </template>
          </el-table-column>
        </el-table>

        <el-divider content-position="center">申请变更项目商品信息</el-divider>

        <el-table
          :scrollbar-always-on="true"
          style="margin-bottom: 20px"
          :data="form.afterChangeProjectNeedGoodsList"
          :border="true"
          class="project_goods_list_wrap"
        >
          <el-table-column
            prop="goodsSerialNumber"
            label="方案明细序列号"
            align="center"
            width="120"
          />
          <el-table-column prop="goodsNo" label="商品编码" align="center" width="150">
            <template #default>
              <AutoComplete
                v-model="form.goodsNo"
                placeholder="请输入商品编码"
                :suggestionsApi="searchGoodsNo2"
                valueKey="goodsId"
                nameKey="goodsNo"
                @select="onSelectSearchGoodsNo"
              />
            </template>
          </el-table-column>
          <el-table-column prop="goodsName" label="商品库商品" align="center" width="180" />
          <el-table-column label="单份数量" align="center" width="80">
            <template #default="scope">
              <Input
                v-model="scope.row.goodsNum"
                @input="
                  numberFn({
                    data: form,
                    name: `afterChangeProjectNeedGoodsList[${scope.$index}].goodsNum`,
                    isInt: true
                  })
                "
                @keyup="calcTotal"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="单份集采结算价(转换前,不含运)"
            align="center"
            width="220"
            v-if="[1, 2].includes(form.businessType)"
            key="groupBuyingPrice3"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput:
                    Number(scope.row.groupBuyingPrice) > Number(scope.row.spuGroupBuyingPrice),
                  greenInput:
                    Number(scope.row.groupBuyingPrice) < Number(scope.row.spuGroupBuyingPrice),
                  '': Number(scope.row.groupBuyingPrice) == Number(scope.row.spuGroupBuyingPrice)
                }"
              >
                <Input
                  v-model="scope.row.groupBuyingPrice"
                  @input="
                    numberFn({
                      data: form,
                      name: `afterChangeProjectNeedGoodsList[${scope.$index}].groupBuyingPrice`
                    })
                  "
                  @keyup="calcGroupCostPriceMoney"
                />
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="groupCostPrice"
            label="单份集采成本价(转换后)"
            align="center"
            width="220"
            v-if="[1, 2].includes(form.businessType)"
            key="groupCostPrice3"
          />
          <el-table-column
            prop="goodsInPrice"
            label="单份一件代发结算价(转换前)"
            align="center"
            width="220"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="goodsInPrice3"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput: Number(scope.row.goodsInPrice) > Number(scope.row.spuGoodsInprice),
                  greenInput: Number(scope.row.goodsInPrice) < Number(scope.row.spuGoodsInprice),
                  '': Number(scope.row.goodsInPrice) == Number(scope.row.spuGoodsInprice)
                }"
              >
                <Input
                  v-model="scope.row.goodsInPrice"
                  @input="
                    numberFn({
                      data: form,
                      name: `afterChangeProjectNeedGoodsList[${scope.$index}].goodsInPrice`
                    })
                  "
                  :disabled="form.businessType !== 6"
                  @keyup="calcCostPriceMoney"
                />
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="costPrice"
            label="单份一件代发成本价(转换后)"
            align="center"
            width="220"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="costPrice3"
          />
          <el-table-column prop="goodsTaxPoint" label="税点" align="center" width="55" />
          <el-table-column prop="supName" label="供应商" align="center" width="160">
            <template #default="scope">
              <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
            </template>
          </el-table-column>
          <el-table-column prop="cgName" label="采购员" align="center" width="80" />
          <el-table-column label="发货内容" align="center" width="200">
            <template #default="scope">
              <p class="ell" @click="handleGoodsRemark(scope.row.goodsRemark, '发货内容')">
                {{ scope.row.goodsRemark }}
              </p>
            </template>
          </el-table-column>
          <el-table-column label="采购备注" align="center" width="170">
            <template #default="scope">
              <Input
                v-model="scope.row.remark"
                type="textarea"
                :autosize="true"
                resize="none"
                :showWordLimit="false"
              />
            </template>
          </el-table-column>
        </el-table>

        <template v-if="type !== 'edit'">
          <el-form-item label="变更内容" prop="changeContent">
            <Input v-model="form.changeContent" placeholder="请输入变更内容" />
          </el-form-item>
        </template>

        <el-form-item label="变更申请备注" prop="applyRemark">
          <Input
            v-model="form.applyRemark"
            type="textarea"
            autosize
            placeholder="请输入价格申请备注"
          />
        </el-form-item>

        <el-form-item label="审核记录" prop="auditLog">
          <span class="log">{{ form.auditLog }}</span>
        </el-form-item>
      </template>
      <template v-else>
        <el-form-item label="项目名称" prop="projectName">
          <Input v-model="form.projectName" placeholder="请输入项目名称" :disabled="true" />
        </el-form-item>

        <el-form-item label="项目编号" prop="projectNo">
          <Input v-model="form.projectNo" placeholder="请输入项目编号" :disabled="true" />
        </el-form-item>

        <el-divider content-position="center">当前项目商品信息</el-divider>

        <el-table
          :scrollbar-always-on="true"
          :data="form.beforeChangeProjectNeedGoodsList"
          :border="true"
          max-height="760"
          class="project_goods_list_wrap"
        >
          <el-table-column
            prop="boxNo"
            label="礼券ID"
            align="center"
            width="125"
            v-if="[0, 3].includes(form.businessType)"
            key="boxNo3"
          />
          <el-table-column type="index" align="center" width="40" v-else key="boxNo4" />
          <el-table-column label="方案名称" align="center" width="140">
            <template #default="scope">
              <p style="white-space: pre-wrap">{{ scope.row.needParcelName }}</p>
            </template>
          </el-table-column>
          <el-table-column label="方案明细" align="center" width="260">
            <template #default="scope">
              <Input v-model="scope.row.schemeDetail" type="textarea" :rows="3" :disabled="true" />
            </template>
          </el-table-column>
          <el-table-column label="方案数量" align="center" width="80">
            <template #default="scope">
              <span>{{ [0, 3].includes(form.businessType) ? '-' : scope.row.needGoodsNum }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="needGoodsPrice"
            :label="
              [0, 3].includes(form.businessType)
                ? '方案商品价格(商城商品显示价格)'
                : '单份方案售价(折扣后)'
            "
            align="center"
            width="80"
          />
          <el-table-column
            prop="schemeCostPrice"
            label="单份方案成本价(折扣后)"
            align="center"
            width="90"
          />
          <el-table-column label="销售备注" align="center" width="140">
            <template #default="scope">
              <p style="white-space: pre-wrap">{{ scope.row.salesRemark }}</p>
            </template>
          </el-table-column>
          <el-table-column
            prop="goodsSerialNumber"
            label="方案明细序列号"
            align="center"
            width="120"
          />
          <el-table-column prop="goodsNo" label="商品编码" align="center" width="120" />
          <el-table-column prop="goodsName" label="商品库商品" align="center" width="180" />
          <el-table-column prop="goodsNum" label="单份数量" align="center" width="80" />
          <el-table-column
            label="单份集采结算价(转换前,不含运)"
            align="center"
            width="100"
            v-if="[1, 2].includes(form.businessType)"
            key="groupBuyingPrice2"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput:
                    Number(scope.row.groupBuyingPrice) > Number(scope.row.spuGroupBuyingPrice),
                  greenInput:
                    Number(scope.row.groupBuyingPrice) < Number(scope.row.spuGroupBuyingPrice),
                  '': Number(scope.row.groupBuyingPrice) == Number(scope.row.spuGroupBuyingPrice)
                }"
              >
                {{ scope.row.groupBuyingPrice }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="groupCostPrice"
            label="单份集采成本价(转换后)"
            align="center"
            width="100"
            v-if="[1, 2].includes(form.businessType)"
            key="groupCostPrice2"
          />
          <el-table-column
            prop="goodsInPrice"
            label="单份一件代发结算价(转换前)"
            align="center"
            width="80"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="goodsInPrice2"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput: Number(scope.row.goodsInPrice) > Number(scope.row.spuGoodsInprice),
                  greenInput: Number(scope.row.goodsInPrice) < Number(scope.row.spuGoodsInprice),
                  '': Number(scope.row.goodsInPrice) == Number(scope.row.spuGoodsInprice)
                }"
              >
                {{ scope.row.goodsInPrice }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="costPrice"
            label="单份一件代发成本价(转换后)"
            align="center"
            width="80"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="costPrice2"
          />
          <el-table-column prop="goodsTaxPoint" label="税点" align="center" width="55" />
          <el-table-column prop="supName" label="供应商" align="center" width="160">
            <template #default="scope">
              <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
            </template>
          </el-table-column>
          <el-table-column prop="cgName" label="采购员" align="center" width="80" />
          <el-table-column label="发货内容" align="center" width="200">
            <template #default="scope">
              <p class="ell" @click="handleGoodsRemark(scope.row.goodsRemark, '发货内容')">
                {{ scope.row.goodsRemark }}
              </p>
            </template>
          </el-table-column>
          <el-table-column label="采购备注" align="center" width="160">
            <template #default="scope">
              <p style="white-space: pre-wrap">{{ scope.row.remark }}</p>
            </template>
          </el-table-column>
        </el-table>

        <el-divider content-position="center">申请变更项目商品信息</el-divider>

        <el-table
          :scrollbar-always-on="true"
          style="margin-bottom: 20px"
          :data="form.afterChangeProjectNeedGoodsList"
          :border="true"
          max-height="760"
          class="project_goods_list_wrap"
        >
          <el-table-column
            prop="boxNo"
            label="礼券ID"
            align="center"
            width="125"
            v-if="[0, 3].includes(form.businessType)"
            key="boxNo5"
          />
          <el-table-column type="index" align="center" width="40" v-else key="boxNo6" />
          <el-table-column label="方案名称" align="center" width="140">
            <template #default="scope">
              <p style="white-space: pre-wrap">{{ scope.row.needParcelName }}</p>
            </template>
          </el-table-column>
          <el-table-column label="方案明细" align="center" width="260">
            <template #default="scope">
              <Input v-model="scope.row.schemeDetail" type="textarea" :rows="3" :disabled="true" />
            </template>
          </el-table-column>
          <el-table-column label="方案数量" align="center" width="80">
            <template #default="scope">
              <span>{{ [0, 3].includes(form.businessType) ? '-' : scope.row.needGoodsNum }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="needGoodsPrice"
            :label="
              [0, 3].includes(form.businessType)
                ? '方案商品价格(商城商品显示价格)'
                : '单份方案售价(折扣后)'
            "
            align="center"
            width="80"
          />
          <el-table-column
            prop="schemeCostPrice"
            label="单份方案成本价(折扣后)"
            align="center"
            width="90"
          />
          <el-table-column label="销售备注" align="center" width="140">
            <template #default="scope">
              <p style="white-space: pre-wrap">{{ scope.row.salesRemark }}</p>
            </template>
          </el-table-column>
          <el-table-column label="方案明细序列号" align="center" width="120">
            <template #default="scope">
              <Input
                v-model="scope.row.goodsSerialNumber"
                type="textarea"
                :autosize="true"
                resize="none"
                :showWordLimit="false"
              />
            </template>
          </el-table-column>
          <el-table-column prop="goodsNo" label="商品编码" align="center" width="130">
            <template #default="scope">
              <p>{{ scope.row.goodsNo }}</p>
              <div v-show="type === 'edit'">
                <el-button
                  circle
                  size="small"
                  type="primary"
                  icon="edit-outline"
                  @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeEdit')"
                  title="编辑"
                ></el-button>
                <el-button
                  circle
                  size="small"
                  type="warning"
                  icon="plus"
                  @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeAdd')"
                  title="添加子商品"
                ></el-button>
                <el-button
                  circle
                  size="small"
                  type="danger"
                  icon="delete"
                  @click="handleChangeGoodsDelete(scope.row, scope.$index)"
                  v-if="
                    checkDelCondition(
                      scope.$index,
                      form.afterChangeProjectNeedGoodsList,
                      scope.row.batchNo
                    )
                  "
                  key="delCondition1"
                  title="删除"
                ></el-button>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="goodsName" label="商品库商品" align="center" width="180" />
          <el-table-column label="单份数量" align="center" width="80">
            <template #default="scope">
              <Input
                v-model="scope.row.goodsNum"
                @input="
                  numberFn({
                    data: form,
                    name: `afterChangeProjectNeedGoodsList[${scope.$index}].goodsNum`
                  })
                "
                @keyup="calcTotal"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="单份集采结算价(转换前,不含运)"
            align="center"
            width="100"
            v-if="[1, 2].includes(form.businessType)"
            key="groupBuyingPrice3"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput:
                    Number(scope.row.groupBuyingPrice) > Number(scope.row.spuGroupBuyingPrice),
                  greenInput:
                    Number(scope.row.groupBuyingPrice) < Number(scope.row.spuGroupBuyingPrice),
                  '': Number(scope.row.groupBuyingPrice) == Number(scope.row.spuGroupBuyingPrice)
                }"
              >
                <Input
                  v-model="scope.row.groupBuyingPrice"
                  @input="
                    numberFn({
                      data: form,
                      name: `afterChangeProjectNeedGoodsList[${scope.$index}].groupBuyingPrice`
                    })
                  "
                  @keyup="calcTotal"
                />
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="groupCostPrice"
            label="单份集采成本价(转换后)"
            align="center"
            width="100"
            v-if="[1, 2].includes(form.businessType)"
            key="groupCostPrice3"
          />
          <el-table-column
            prop="goodsInPrice"
            label="单份一件代发结算价(转换前)"
            align="center"
            width="80"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="goodsInPrice3"
          >
            <template #default="scope">
              <div
                :class="{
                  redInput: Number(scope.row.goodsInPrice) > Number(scope.row.spuGoodsInprice),
                  greenInput: Number(scope.row.goodsInPrice) < Number(scope.row.spuGoodsInprice),
                  '': Number(scope.row.goodsInPrice) == Number(scope.row.spuGoodsInprice)
                }"
              >
                <Input
                  v-model="scope.row.goodsInPrice"
                  @input="
                    numberFn({
                      data: form,
                      name: `afterChangeProjectNeedGoodsList[${scope.$index}].goodsInPrice`
                    })
                  "
                  :disabled="form.businessType !== 6"
                  @keyup="calcTotal"
                />
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="costPrice"
            label="单份一件代发成本价(转换后)"
            align="center"
            width="80"
            v-if="[0, 3, 6].includes(form.businessType)"
            key="costPrice3"
          />
          <el-table-column prop="goodsTaxPoint" label="税点" align="center" width="55" />
          <el-table-column prop="supName" label="供应商" align="center" width="160">
            <template #default="scope">
              <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
            </template>
          </el-table-column>
          <el-table-column prop="cgName" label="采购员" align="center" width="80" />
          <el-table-column label="发货内容" align="center" width="200">
            <template #default="scope">
              <p
                style="
                  width: 190px;
                  overflow: hidden;
                  white-space: nowrap;
                  text-overflow: ellipsis;
                  cursor: pointer;
                  color: #4d88fe;
                "
                @click="handleGoodsRemark(scope.row.goodsRemark, '发货内容')"
              >
                {{ scope.row.goodsRemark }}
              </p>
            </template>
          </el-table-column>
          <el-table-column label="采购备注" align="center" width="170">
            <template #default="scope">
              <Input
                v-model="scope.row.remark"
                type="textarea"
                :autosize="true"
                resize="none"
                :showWordLimit="false"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            align="center"
            width="110"
            class-name="small-padding fixed-width"
          >
            <template #default="scope">
              <div v-show="type === 'edit'">
                <el-button
                  size="small"
                  link
                  icon="edit"
                  @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeEdit')"
                  >编辑</el-button
                >
                <el-button
                  size="small"
                  link
                  icon="plus"
                  @click="handleProjectGoodsInfo(scope.row, scope.$index, 'changeAdd')"
                  >添加子商品</el-button
                >
                <el-button
                  size="small"
                  link
                  icon="delete"
                  @click="handleChangeGoodsDelete(scope.row, scope.$index)"
                  v-if="
                    checkDelCondition(
                      scope.$index,
                      form.afterChangeProjectNeedGoodsList,
                      scope.row.batchNo
                    )
                  "
                  key="delCondition1"
                  >删除</el-button
                >
              </div>
            </template>
          </el-table-column>
        </el-table>

        <template v-if="type !== 'edit'">
          <el-form-item label="变更内容" prop="changeContent">
            <Input v-model="form.changeContent" placeholder="请输入变更内容" />
          </el-form-item>
        </template>

        <el-form-item label="变更申请备注" prop="applyRemark">
          <Input
            v-model="form.applyRemark"
            type="textarea"
            autosize
            placeholder="请输入价格申请备注"
          />
        </el-form-item>

        <el-form-item label="审核记录" prop="auditLog">
          <span class="log">{{ form.auditLog }}</span>
        </el-form-item>
      </template>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          v-show="
            ['opeAudit', 'salesAudit', 'salesDirAudit', 'finAudit', 'gmoAudit'].includes(type)
          "
          type="primary"
          :loading="passLoading"
          @click="auditChangeGoodsForm"
          >审核通过</el-button
        >
        <el-button
          v-show="
            ['opeAudit', 'salesAudit', 'salesDirAudit', 'finAudit', 'gmoAudit'].includes(type)
          "
          :loading="refuseLoading"
          @click="auditRefuseForm"
          type="danger"
          plain
          >审核驳回</el-button
        >
        <el-button v-show="type === 'edit'" type="primary" :loading="loading" @click="submit"
          >提 交</el-button
        >
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
  <template v-if="selectGoodsDialogVisible">
    <selectGoodsDialog
      v-model="selectGoodsDialogVisible"
      @onSuccess="submitProjectEditGoods"
      :data="selectGoodsDialogData"
    />
  </template>
</template>
<script setup>
import { ref } from 'vue'
import selectGoodsDialog from '@views/project/components/detail/selectGoodsDialog.vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { searchGoodsNo2 } from '@/apis/goods/goods'

import {
  updateProjectNeedChangeRecord,
  goodsOpeAuditPass,
  goodsOpeAuditRefuse,
  goodsSalesmanAuditPass,
  goodsSalesmanAuditRefuse,
  goodsSalesAuditPass,
  goodsSalesAuditRefuse,
  goodsFinAuditPass,
  goodsFinAuditRefuse,
  goodsGmoAuditPass,
  goodsGmoAuditRefuse
} from '@/apis/project/changeGoods'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({})

const formRef = ref()
let form = ref(props.data)
const passLoading = ref(false)
const refuseLoading = ref(false)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const handleGoodsRemark = (val, title) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, title, {
    confirmButtonText: '关闭',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}
const onSelectSearchGoodsNo = (val) => {
  form.value.afterChangeProjectNeedGoodsList[0] = val
  form.value.afterChangeProjectNeedGoodsList[0].goodsId = val.goodsId
  form.value.afterChangeProjectNeedGoodsList[0].goodsNo = val.goodsNo
}
const calcTotal = () => {}

const selectGoodsDialogVisible = ref(false)
const selectGoodsDialogData = ref()

// 添加子商品
const handleProjectGoodsInfo = (row, index, currentGoodsType) => {
  selectGoodsDialogData.value = {
    ...row,
    businessType: form.value.businessType,
    currentChildIndex: index,
    currentGoodsType: currentGoodsType
  }

  selectGoodsDialogVisible.value = true
}
const submitProjectEditGoods = (addGoodsObj) => {
  const { currentGoodsType, currentChildIndex } = selectGoodsDialogData.value
  if (currentGoodsType === 'changeAdd') {
    form.value.afterChangeProjectNeedGoodsList.splice(currentChildIndex + 1, 0, addGoodsObj)
  } else if (currentGoodsType === 'changeEdit') {
    form.value.afterChangeProjectNeedGoodsList[currentChildIndex] = addGoodsObj
  }
  form.value.afterChangeProjectNeedGoodsList = [].concat(form.value.afterChangeProjectNeedGoodsList)
  calcTotal()
}
const handleChangeGoodsDelete = (row, index) => {
  form.afterChangeProjectNeedGoodsList.splice(index, 1)
  calcTotal()
}
const auditChangeGoodsForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      let func
      if (props.type === 'opeAudit') {
        func = goodsOpeAuditPass
      } else if (props.type === 'salesAudit') {
        func = goodsSalesmanAuditPass
      } else if (props.type === 'salesDirAudit') {
        func = goodsSalesAuditPass
      } else if (props.type === 'finAudit') {
        func = goodsFinAuditPass
      } else if (props.type === 'gmoAudit') {
        func = goodsGmoAuditPass
      }
      passLoading.value = true
      func(form.value.recordId).then((response) => {
        if (response.resCode === '200') {
          ElMessage.success('审核通过')
          passLoading.value = false
          close()
          emit('onRefresh')
        }
      })
    }
  })
}
/** 审核驳回按钮操作 */
const auditRefuseForm = () => {
  ElMessageBox.prompt('', '审核驳回', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入审核驳回理由',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      recordId: form.value.recordId,
      operateRemark: value
    }
    let func
    if (props.type === 'opeAudit') {
      func = goodsOpeAuditRefuse
    } else if (props.type === 'salesAudit') {
      func = goodsSalesmanAuditRefuse
    } else if (props.type === 'salesDirAudit') {
      func = goodsSalesAuditRefuse
    } else if (props.type === 'finAudit') {
      func = goodsFinAuditRefuse
    } else if (props.type === 'gmoAudit') {
      func = goodsGmoAuditRefuse
    }
    refuseLoading.value = true
    func(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('驳回成功')
        refuseLoading.value = false
        close()
        emit('onRefresh')
      }
    })
  })
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      updateProjectNeedChangeRecord(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()

          ElMessage.success('修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
<style lang="scss">
.dialog-footer {
  text-align: right;
}
.ell {
  width: 190px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
.log {
  background-color: #f5f7fa;
  border: 1px solid #dfe4ed;
  color: #303030;
  padding: 5px 15px;
  display: block;
  line-height: 1.5;
  border-radius: 4px;
  white-space: pre-wrap;
  min-height: 70px;
}
</style>
