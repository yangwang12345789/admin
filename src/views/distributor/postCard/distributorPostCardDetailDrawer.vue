<template>
  <el-drawer
    :key="drawerKey"
    direction="rtl"
    :model-value="modelValue"
    size="85%"
    :close-on-click-modal="true"
    :destroy-on-close="true"
    append-to-body
    @close="close"
    modal-class="my-drawer"
  >
    <template #header>
      <div>
        <span class="title">{{
          type === 'add' ? '新增海报' : type === 'view' ? '查看海报' : '编辑海报'
        }}</span>
      </div>
    </template>
    <template #default>
      <div class="content">
        <div class="flex">
          <div class="left" v-if="type !== 'view'">
            <createPostCard ref="createPostCardRef" :data="form" />
          </div>
          <div class="left" v-if="type === 'view'" style="padding: 0 100px">
            <img :src="form.posterUrl" width="430" style="padding-top: 50px" />
          </div>
          <div class="right flex-1">
            <el-form
              ref="formRef"
              :model="form"
              :rules="rules"
              label-width="120px"
              :disabled="type === 'view'"
            >
              <el-form-item label="分销商名称" prop="distributorName">
                <AutoComplete
                  v-model="form.distributorName"
                  placeholder="请输入分销商名称"
                  @select="onSelectDistributorName"
                  :suggestionsApi="queryDistributorListByName"
                  valueKey="distributorId"
                  nameKey="distributorName"
                  searchKey="distributorName"
                  :disabled="['view'].includes(type)"
                />
              </el-form-item>
              <template v-if="form.distributorId">
                <el-form-item label="客户名称" prop="channelName">
                  <AutoComplete
                    v-model="form.channelName"
                    placeholder="请输入客户名称"
                    @select="onSelectChannelName"
                    :suggestionsApi="queryChannelByName"
                    valueKey="channelId"
                    nameKey="channelName"
                    searchKey="channelName"
                    :searchData="{
                      distributorId: form.distributorId
                    }"
                    :disabled="['view'].includes(type)"
                  />
                </el-form-item>
                <template v-if="form.channelNo">
                  <el-form-item label="选择商品" prop="goodsName" class="input-required">
                    <AutoComplete
                      v-model="form.goodsName"
                      placeholder="请选择商品"
                      :suggestionsApi="queryMallGoodsListByName"
                      valueKey="goodsNo"
                      nameKey="goodsName"
                      @select="onSelectGoods"
                      @clear="onClearGoods"
                      :searchData="{
                        mallId: form.mallId
                      }"
                      :disabled="['view'].includes(type)"
                    />
                  </el-form-item>
                  <el-form-item label="海报商品名称" prop="postGoodsName">
                    <Input :maxlength="10" v-model="form.postGoodsName" />
                    <div class="info2 danger">提示：商品名称最多10个字</div>
                  </el-form-item>
                  <el-form-item label="商品编码" prop="goodsNo">
                    <Input v-model="form.goodsNo" :disabled="true" />
                  </el-form-item>
                  <el-form-item label="商品售价" prop="mallGoodsPrice">
                    <Input v-model="form.mallGoodsPrice" :disabled="true" /> </el-form-item
                ></template>
                <el-form-item label="商品卖点1" prop="sellingPointOne"
                  ><Input
                    v-model="form.sellingPointOne"
                    placeholder="请输入商品卖点1"
                    :maxlength="24"
                  />
                  <div class="info2 danger">提示：商品卖点1最多24个字</div></el-form-item
                >

                <el-form-item label="商品卖点2" prop="sellingPointTwo"
                  ><Input
                    v-model="form.sellingPointTwo"
                    placeholder="请输入商品卖点2"
                    :maxlength="11"
                  />
                  <div class="info2 danger">提示：商品卖点2最多11个字</div></el-form-item
                >

                <el-form-item label="商品图片" prop="posterGoodsUrl">
                  <UploadPreviewButton
                    ref="posterGoodsUrlRef"
                    tips="高清图片，建议尺寸430*510mm"
                    v-model="form.posterGoodsUrl"
                    :limit="1"
                    :size="20"
                    @onSuccess="onValidate('posterGoodsUrl')"
                    :disabled="type === 'view'"
                  />
                  <div class="link" @click="onSelectGallery">选择图库照片</div>
                </el-form-item>
              </template>
            </el-form>
          </div>
        </div>
      </div>
    </template>
    <template #footer>
      <div style="flex: auto; text-align: center">
        <el-button @click="close">关 闭</el-button>
        <template v-if="type !== 'view'">
          <el-button :loading="loading" @click="onSave" :disabled="loading" type="primary"
            >保存海报</el-button
          ></template
        >
      </div>
    </template>
  </el-drawer>

  <gallerySelectDialog
    v-model="dialogVisible"
    :ref="gallerySelectDialogRef"
    @onSubmit="onSubmitGallery"
  />
</template>
<script setup>
import { queryUpToken } from '@/apis/common'
import { nextTick, onMounted, ref, watch } from 'vue'
import createPostCard from './createPostCard.vue'
import {
  queryMallGoodsListByName,
  queryDistributorListByName,
  queryChannelByName,
  savePoster,
  updatePoster,
  queryPosterNo
} from '@/apis/distributor/postCard'
import gallerySelectDialog from './gallerySelectDialog.vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { singleUpdateFile } from '@/apis/common'
import { base64ToFile, dataURLtoBlob } from '@/utils'
import { ElMessage } from 'element-plus'
import axios from 'axios'
import { isEmpty } from 'lodash'

const props = defineProps(['modelValue', 'type', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const createPostCardRef = ref()
const formRef = ref()
let form = ref(props.data)
const isLoading = ref(false)
const loading = ref(false)
const posterData = ref()

const replaceUrlParams = (template, params) => {
  return template.replace(/{(.*?)}/g, (_, key) => {
    return params[key] !== undefined ? params[key] : `{${key}}`
  })
}

const onSelectDistributorName = (val) => {
  form.value.distributorId = val.distributorId
  form.value.distributorName = val.distributorName

  if (isEmpty(val)) {
    onSelectChannelName({})
    onSelectGoods({})
  }
}

const onSelectChannelName = (val) => {
  form.value.channelId = val.channelId
  form.value.channelName = val.channelName
  form.value.channelNo = val.channelNo
  form.value.mallId = val.mallId
  if (isEmpty(val)) {
    onSelectGoods({})
  }
  if (props.type === 'add' && val.channelId) {
    queryPosterNo(val.channelId).then((res) => {
      if (res.resCode === '200') {
        form.value.posterNo = res.data?.posterNo
      }
    })
  }
}
const posterGoodsUrlRef = ref()
const onSelectGoods = (val) => {
  form.value.goodsName = val.goodsName
  form.value.postGoodsName = val.goodsName?.slice(0, 10)
  form.value.goodsNo = val.goodsNo
  form.value.mallGoodsPrice = val.mallGoodsPrice
  form.value.qrCodeUrl = val.mallGoodsId
    ? replaceUrlParams(props.data.qrcodeTemplate, {
        mallGoodsId: val.mallGoodsId,
        channelNo: form.value.channelNo
      })
    : ''

  form.value.mallGoodsId = val.mallGoodsId
  form.value.posterGoodsUrl = val.goodsUrl
  if (posterGoodsUrlRef.value) {
    posterGoodsUrlRef.value.setFileList(val.goodsUrl)
  }
}
const onClearGoods = () => {
  form.value.goodsName = undefined
  form.value.postGoodsName = undefined
  form.value.goodsNo = undefined
  form.value.mallGoodsPrice = undefined
  form.value.qrCodeUrl = undefined
  form.value.mallGoodsId = undefined
}

const drawerKey = ref(Date.now())
const rules = ref({
  goodsName: [{ required: true, message: '商品名称不能为空', trigger: 'blur' }],
  postGoodsName: [{ required: true, message: '海报商品名称不能为空', trigger: 'blur' }],
  goodsNo: [{ required: true, message: '商品编码不能为空', trigger: 'blur' }],
  mallGoodsPrice: [{ required: true, message: '商品售价不能为空', trigger: 'blur' }],
  sellingPointOne: [{ required: true, message: '卖点1不能为空', trigger: 'blur' }],
  sellingPointTwo: [{ required: true, message: '卖点2不能为空', trigger: 'blur' }],
  posterGoodsUrl: [{ required: true, message: '商品图片不能为空', trigger: 'change' }],
  distributorName: [
    {
      required: true,
      message: '请选择分销商',
      trigger: 'blur'
    }
  ],
  channelName: [
    {
      required: true,
      message: '请选择渠道客户名称',
      trigger: 'blur'
    }
  ],
  goodsName: [
    {
      required: true,
      message: '请选择商品',
      trigger: 'blur'
    }
  ]
})

const onValidate = (name) => {
  formRef.value.validateField(name)
}
const close = () => {
  emit('update:modelValue', false)
}

const onSave = () => {
  formRef.value?.validate((valid) => {
    if (valid) {
      loading.value = true

      createPostCardRef.value
        ?.onCreate(form.value)
        .then(async (canvasPostUrl) => {
          try {
            const res = await queryUpToken({ fileName: '海报.png' })

            if (res.resCode === '200') {
              const { fileName, upToken } = res.data || {}

              const blob = dataURLtoBlob(canvasPostUrl)
              const action = `https://up-z0.qiniup.com/`

              let formData = new FormData()
              formData.append('file', blob)
              formData.append('token', upToken)
              formData.append('key', fileName)

              const response = await axios.post(action, formData, {
                headers: {
                  'Content-Type': 'multipart/form-data'
                }
              })

              console.log('>>> response', response)

              if (response.status === 200) {
                form.value.posterUrl = `https://image.liwuhez.com/${response.data?.key}`
                let func = savePoster
                if (props.type === 'edit') {
                  func = updatePoster
                }
                func(form.value)
                  .then((response) => {
                    loading.value = false
                    if (response.resCode == '200') {
                      close()
                      ElMessage.success(props.type === 'add' ? '新增成功' : '修改成功')
                      emit('onRefresh')
                    }
                  })
                  .catch((err) => {
                    ElMessage.error('上传失败')
                    console.log(err)
                    loading.value = false
                  })
              } else {
                console.log(response.data)
                ElMessage.error(response.data?.msg)
                loading.value = false
              }
            }
          } catch (error) {
            console.log(error)
            ElMessage.error('上传失败:', error.response?.data || error.message)
            loading.value = false
          }
        })
        .catch((error) => {
          console.log(error)
          ElMessage.error('上传失败')
          loading.value = false
        })
    }
  })
}

const dialogVisible = ref()
const onSelectGallery = () => {
  dialogVisible.value = true
}

const gallerySelectDialogRef = ref()
const onSubmitGallery = (imgUrl) => {
  if (imgUrl) {
    form.value.posterGoodsUrl = imgUrl
    posterGoodsUrlRef.value.setFileList(imgUrl)
  }
  onValidate('posterGoodsUrl')
}
</script>

<style lang="scss" scoped>
.left,
.right {
  padding: 16px;
  flex: 1;
}
.flex {
  align-items: flex-start;
}
.info2 {
  font-size: 12px;
}
.right {
  padding: 40px 16px 0;
  text-align: left;
  overflow: auto;
  max-height: 730px;
  background-color: #fff;
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .title {
    font-weight: bold;
    margin: 16px 0;
    font-size: 16px;
  }
  .more {
    font-size: 12px;
  }
}
</style>
