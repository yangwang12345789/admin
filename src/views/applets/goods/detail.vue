<template>
  <PageWrapLayout class="page">
    <div class="page-detail">
      <el-form
        class="my-form"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="200px"
        :scroll-to-error="true"
      >
        <el-form-item ref="mallGoodsName" label="商品名称" prop="mallGoodsName">
          <Input v-model="form.mallGoodsName" placeholder="请输入商品名称" />
        </el-form-item>

        <el-form-item label="筛选标签" prop="labelIds" class="input-required">
          <el-checkbox-group v-model="form.labelIds">
            <el-checkbox
              v-for="item in labelListOptions"
              :key="item.labelId"
              :value="item.labelId"
              name="labelIds"
              >{{ item.labelName }}</el-checkbox
            >
          </el-checkbox-group>
        </el-form-item>
        <el-form-item
          ref="categoryValue"
          label="商品分类"
          class="input-required"
          prop="categoryValue"
        >
          <el-cascader
            v-model="form.categoryValue"
            :options="categoryOptions"
            :props="categoryProps"
            @change="handleCategoryChange"
          />
        </el-form-item>
        <el-form-item
          ref="mallGoodsPrice"
          label="售价"
          prop="mallGoodsPrice"
          class="input-required"
        >
          <Input
            v-model="form.mallGoodsPrice"
            placeholder="请输入售价"
            @input="
              numberFn({
                data: form,
                name: `mallGoodsPrice`
              })
            "
          >
            <template #append>元</template>
          </Input>
        </el-form-item>
        <el-form-item
          ref="mallGoodsIntroduce"
          label="商品简介"
          prop="mallGoodsIntroduce"
          class="input-required"
        >
          <Input
            v-model="form.mallGoodsIntroduce"
            type="textarea"
            :rows="4"
            placeholder="简述产品或者品牌的亮点，激发消费者购买欲，必须是80字以内，勿超！ "
          />
        </el-form-item>
        <el-form-item ref="mallGoodsLicenseNotes" label="商品授权提示" prop="mallGoodsLicenseNotes">
          <Input v-model="form.mallGoodsLicenseNotes" placeholder="请输入商品授权提示" />
        </el-form-item>
        <el-form-item
          ref="mallGoodsUrl"
          label="商品主图"
          prop="mallGoodsUrl"
          class="input-required"
        >
          <UploadPreviewButton
            v-model="form.mallGoodsUrl"
            ref="mallGoodsUrlRef"
            tips="商品主图背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中"
            @onSuccess="onValidate('mallGoodsUrl')"
            :isNeedWhite="true"
          />
        </el-form-item>

        <el-form-item label="商品轮播图" prop="mallGoodsMoreUrl" class="input-required">
          <image-drag
            :limit="5"
            :tips="bannerTips"
            v-model="form.mallGoodsMoreUrl"
            ref="mallGoodsMoreUrlRef"
            @onSuccess="onValidate('mallGoodsMoreUrl')"
          />
        </el-form-item>
        <el-form-item label="商品详情图" prop="mallGoodsDetailUrl" class="input-required">
          <image-drag
            :limit="30"
            :tips="detailTips"
            v-model="form.mallGoodsDetailUrl"
            ref="mallGoodsDetailUrlRef"
            @onSuccess="onValidate('mallGoodsDetailUrl')"
          />
        </el-form-item>
      </el-form>
      <div class="fixed-dialog-footer">
        <el-button type="primary" :loading="loading" @click="submitForm">确 定</el-button>
        <el-button @click="goBack">返 回</el-button>
      </div>
    </div>
    <template v-if="weixinGoodsDetailPreviewDialogVisible">
      <weixinGoodsDetailPreviewDialog
        detailImgStr="mallGoodsDetailUrl"
        moreImgsrc="mallGoodsMoreUrl"
        v-model="weixinGoodsDetailPreviewDialogVisible"
        :data="form"
      />
    </template>
    <div class="preview-btn" @click="weixinGoodsDetailPreviewDialogVisible = true">
      效果<br />预览
    </div>
  </PageWrapLayout>
</template>
<script setup>
import { getLabelList } from '@/apis/applets/label'
import { getTreeCategoryList } from '@/apis/applets/category'
import { getMallGoodsInfo, updateMallGoods } from '@/apis/applets/goods'
import weixinGoodsDetailPreviewDialog from '@views/components/weixinGoodsDetailPreviewDialog.vue'
import { computed, reactive, ref, onActivated, nextTick, onBeforeMount, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'

const { numberFn, validateEmpty, validateImage } = useCommonMixins()
defineOptions({
  name: 'AppletsGoodsDetail'
})
const bannerTips =
  '商品展示图片，首张展示图片背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中，大小不超过2M'
const detailTips =
  '商品详情图片，图片尺寸为宽720*高不限(像素)，建议单张大小不超过2M，数量不超过30张，图片中必须包含商品名称、商品型号、商品配置/参数/明细等具体信息，食品和洗护用品要添加保质期，详情页中不得含有广告限制词，不符要求的商品审核一律不予通过'

const route = useRoute()
const router = useRouter()

const formRef = ref()
const categoryProps = {
  value: 'cid',
  label: 'cidName',
  children: 'chirldrenList'
}
const initForm = {
  labelIds: []
}
let form = ref(initForm)
const initFormDefaultRef = ref(initForm)
const weixinGoodsDetailPreviewDialogVisible = ref(false)

const validateEmptyType = (rule, value, callback) => {
  if (Array.isArray(value) && value[0] === 0) {
    callback(new Error('请选择商品分类'))
  } else {
    callback()
  }
}
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = reactive({
  mallGoodsName: [{ required: true, message: '请输入组合品名称', trigger: 'blur' }],
  categoryValue: [
    { required: true, message: '请选择商品分类', trigger: 'change' },
    { validator: validateEmptyType, trigger: 'change' }
  ],
  labelIds: [{ required: true, message: '请选择筛选标签', trigger: 'change' }],
  mallGoodsPrice: [{ required: true, message: '请输入商品售价', trigger: 'blur' }],
  mallGoodsIntroduce: [{ validator: validateEmpty, message: '请输入商品简介', trigger: 'blur' }],
  mallGoodsUrl: [
    { required: true, validator: validateImage, message: '请上传商品主图', trigger: 'change' }
  ],
  mallGoodsMoreUrl: [
    { required: true, validator: validateImage, message: '请上传商品轮播图', trigger: 'change' }
  ],
  mallGoodsDetailUrl: [
    { required: true, validator: validateImage, message: '请上传商品详情图', trigger: 'change' }
  ]
})

const handleCategoryChange = (value) => {
  if (value) {
    if (value.length == 2) {
      form.value.miniOneCid = value[0]
      form.value.miniTwoCid = value[1]
    }
  }
}

/** 提交按钮 */
const loading = ref(false)
const submitForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      updateMallGoods({
        ...form.value,
        labelIds: form.value.labelIds.sort().toString()
      }).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          ElMessage.success('修改成功')
          emit('onRefresh')
          router.go(-1)
        }
      })
    } else {
      console.log('valid', valid)
    }
  })
}

// 重置
const resetForm = () => {
  formRef.value?.resetFields()
  form.value = initFormDefaultRef.value
  mallGoodsUrlRef.value?.setFileList('')
  mallGoodsMoreUrlRef.value?.setBannerList('')
  mallGoodsDetailUrlRef.value?.setBannerList('')
}
const goBack = () => {
  router.go(-1)
  resetForm()
}
const mallGoodsUrlRef = ref()
const mallGoodsMoreUrlRef = ref()
const mallGoodsDetailUrlRef = ref()
const getDetail = () => {
  getMallGoodsInfo(route.query.miniMallGoodsId).then((response) => {
    form.value = {
      ...response.data,
      categoryValue: response.data?.miniTwoCid
        ? [response.data?.miniOneCid, response.data?.miniTwoCid]
        : [response.data?.miniOneCid],
      labelIds: response.data?.labelIds
        ? response.data?.labelIds.split(',').map((item) => Number(item))
        : []
    }

    nextTick(() => {
      if (response.data?.mallGoodsUrl) {
        mallGoodsUrlRef.value.setFileList(response.data.mallGoodsUrl)
      }

      if (response.data?.mallGoodsMoreUrl) {
        mallGoodsMoreUrlRef.value?.setBannerList(response.data.mallGoodsMoreUrl)
      }
      if (response.data?.mallGoodsDetailUrl) {
        mallGoodsDetailUrlRef.value?.setBannerList(response.data.mallGoodsDetailUrl)
      }
    })
  })
}

/** 查询分类列表 */
const categoryOptions = ref()
const getCategoryListData = () => {
  getTreeCategoryList().then((response) => {
    categoryOptions.value = response.data
  })
}

const labelListOptions = ref([])
const getLabelListData = () => {
  getLabelList().then((response) => {
    labelListOptions.value = response.data
  })
}

const init = async () => {
  getCategoryListData()
  getLabelListData()
  getDetail()
}

onBeforeMount(() => {
  init()
})
onActivated(() => {
  init()
})
</script>
<style lang="scss" scoped>
.page {
  padding: 16px 0 0;
}
.page-detail {
  padding: 0 16px 80px;
  min-height: 700px;
  .my-form {
    background-color: #fff;
    padding: 24px 24px 24px 0;
    > .el-form-item {
      width: 70%;
    }
  }
}
.flex {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24px;

  .flex-1 {
    flex: 1;
  }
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
  width: 100%;
}
.see-pro {
  display: block;
  cursor: pointer;
  color: #4d88fe;
}
.ell {
  width: 260px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
