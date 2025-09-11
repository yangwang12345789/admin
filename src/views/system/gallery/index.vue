<template>
  <PageWrapLayout>
    <el-row class="image-library" :gutter="20">
      <!-- 左侧：分类管理 -->
      <el-col
        :span="5"
        :class="{
          'min-height': !isSelect
        }"
      >
        <el-card style="height: 100%; overflow-y: auto">
          <div class="card-header" @node-click="handleCategoryClick()">
            <span>图片分类</span>
            <el-button
              v-hasPermi="['sys:gallery:category']"
              type="primary"
              icon="plus"
              size="small"
              @click="onAdd()"
              link
              >新增分类</el-button
            >
          </div>
          <el-tree
            default-expand-all
            :data="categories"
            node-key="id"
            :props="{ label: 'cidName', children: 'children' }"
            @node-click="handleCategoryClick"
            :expand-on-click-node="false"
          >
            <template #default="{ node, data }">
              <span :class="{ 'tree-row': true, active: selectedCategory.cid === data.cid }">
                <span class="title">{{ data.cidName }}</span>
                <span class="right" v-hasPermi="['sys:gallery:category']">
                  <el-button
                    v-show="data.type === 1"
                    icon="plus"
                    size="small"
                    @click.stop="onEdit(data, 'add')"
                    type="primary"
                    link
                  ></el-button>
                  <el-button
                    icon="edit"
                    size="small"
                    @click.stop="onEdit(data, 'edit')"
                    type="primary"
                    link
                  ></el-button>
                  <el-button
                    icon="delete"
                    size="small"
                    type="danger"
                    @click.stop="onDel(data, node)"
                    link
                  ></el-button>
                </span>
              </span>
            </template>
          </el-tree>
        </el-card>
      </el-col>

      <!-- 右侧：图片库 -->
      <el-col
        :class="{
          'min-height': !isSelect
        }"
        :span="imagesList.length > 0 && !isSelect ? 13 : 19"
      >
        <el-card>
          <div class="search-upload">
            <el-input clearable v-model="searchKeyword" placeholder="搜索图片" class="search-input">
              <template #append>
                <el-button class="search-btn" type="primary" @click="getList">搜索</el-button>
              </template>
            </el-input>
            <el-upload
              v-hasPermi="['sys:gallery:upload']"
              v-if="!isSelect"
              class="upload-btn"
              action=""
              accept=".jpg,.jpeg,.png"
              :on-change="handleUploadSuccess"
              :show-file-list="false"
              :auto-upload="false"
            >
              <el-button :loading="loading" type="primary" icon="upload">上传图片</el-button>
            </el-upload>
          </div>

          <!-- 图片栅格 -->
          <el-row :gutter="20" v-if="imagesList.length > 0">
            <el-col
              v-for="img in imagesList"
              :key="img.id"
              :xs="24"
              :sm="12"
              :md="12"
              :lg="12"
              :xl="8"
            >
              <el-card
                shadow="hover"
                class="image-card"
                :class="{ 'selected-image': selectedImage && selectedImage.imgId === img.imgId }"
                @click="onSelectImage(img)"
              >
                <img :src="img.imgUrl" class="image-preview" />

                <div v-if="selectedImage && selectedImage.imgId === img.imgId" class="label">
                  <el-icon class="icon-success"><Check /></el-icon>
                </div>
                <div class="image-info">
                  <div class="name">{{ img.imgName }}</div>
                  <div class="flex subtitle">
                    <div>{{ img.imgSize }}</div>
                    <div>{{ img.fileSize }}MB</div>
                  </div>
                  <div class="date">{{ img.createTime }}</div>
                </div>
              </el-card>
            </el-col>
          </el-row>

          <div v-else>
            <el-empty description="暂无数据"></el-empty>
          </div>
          <!-- 分页 -->
          <div class="pagination">
            <el-pagination
              background
              layout="prev, pager, next"
              :total="total"
              :page-size="pageSize"
              @current-change="handlePageChange"
            />
          </div>
        </el-card>
      </el-col>

      <!-- 图片详情侧栏 -->
      <el-col :span="6" v-if="!isSelect">
        <el-card class="image-detail" v-if="galleryDetailData">
          <img :src="galleryDetailData.imgUrl" class="image-preview-detail" />
          <div class="info" style="margin-top: 20px">
            <div>名称: {{ galleryDetailData.imgName }}</div>
            <div>大小: {{ galleryDetailData.fileSize }}MB</div>
            <div>尺寸: {{ galleryDetailData.imgSize }}</div>
            <div>创建时间: {{ galleryDetailData.createTime }}</div>
            <div>备注: {{ galleryDetailData.imgRemark || '-' }}</div>
          </div>
          <div style="margin-top: 10px; text-align: center">
            <el-button type="primary" @click="downloadImage">下载</el-button>
            <el-button v-hasPermi="['sys:gallery:del']" type="danger" @click="deleteImage"
              >删除</el-button
            >
            <el-button v-hasPermi="['sys:gallery:edit']" type="primary" @click="editImage"
              >修改</el-button
            >
          </div>
        </el-card>
      </el-col>
    </el-row>

    <template v-if="dialogVisible">
      <categoryDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getCategoryList"
      />
    </template>
    <template v-if="galleryDetailVisible">
      <galleryDetailDialog
        v-model="galleryDetailVisible"
        :data="galleryDetailData"
        @onRefresh="getList"
      />
    </template>

    <img
      v-if="imageUrl"
      :src="imageUrl"
      alt="预览图"
      style="max-width: 300px; display: block; margin-top: 1000px; position: fixed"
    />
  </PageWrapLayout>
</template>

<script setup>
import axios from 'axios'
import { ref, reactive, onMounted, nextTick } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { queryUpToken } from '@/apis/common'
import {
  queryImgCategoryList,
  queryImgCategoryInfo,
  deleteImgCategory,
  queryImgList,
  saveImg,
  deleteImg,
  queryImgInfo
} from '@/apis/system/gallery'
import categoryDetailDialog from '@views/system/gallery/categoryDetailDialog.vue'
import galleryDetailDialog from '@views/system/gallery/galleryDetailDialog.vue'
import { getCategory } from '@/apis/coffeemini/category'
import { cloneDeep, isEmpty } from 'lodash'
import { convertBytes } from '@/utils'

const props = defineProps(['isSelect'])

defineOptions({
  name: 'SystemGallery'
})
const categories = ref([])
const selectedCategory = ref({})
const imagesList = ref([])
const selectedImage = ref(null)
const searchKeyword = ref('')
const pageSize = 9
const total = ref(0)
const pageNum = ref(1)
const uploadUrl = '/api/upload'

const handleCategoryClick = (node) => {
  selectedCategory.value = node
  getList()
}
const dialogVisible = ref(false)
let dialogData = ref()
const type = ref()

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {
    type: 1
  }
  dialogVisible.value = true
}

const onEdit = (row, _type) => {
  if (row) {
    queryImgCategoryInfo(row.cid).then((response) => {
      if (response.resCode === '200') {
        const { type: cidType, cid, cidName, sort, parentId } = response.data
        if (_type === 'add') {
          dialogData.value = {
            type: 2,
            parentId: cid
          }
        } else {
          dialogData.value = {
            type: cidType,
            cid,
            cidName,
            sort,
            parentId
          }
        }

        type.value = _type
        dialogVisible.value = true
      }
    })
  }
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.cidName + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    deleteImgCategory(row.cid).then((response) => {
      if (response.resCode === '200') {
        getCategoryList()
        ElMessage.success('删除成功')
      }
    })
  })
}

const handlePageChange = (page) => {
  pageNum.value = page
  getList()
}
const loading = ref(false)
const imageSize = ref()
const imageUrl = ref()
const handleUploadSuccess = async (file) => {
  if (isEmpty(selectedCategory.value) || selectedCategory.value.type === 1) {
    ElMessage.error('请先选择二级分类')
    return false
  }

  try {
    imageUrl.value = URL.createObjectURL(file.raw)

    // 创建图片对象获取尺寸
    const img = new Image()
    img.src = imageUrl.value

    // 使用 await 等待图片加载完成
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = () => reject(new Error('图片加载失败'))
    })
    const X = img.naturalWidth
    const Y = img.naturalHeight

    loading.value = true
    const res = await queryUpToken({ fileName: file.name })

    if (res.resCode === '200') {
      const { fileName, upToken } = res.data || {}
      console.log('>>> file', file)
      const action = `https://up-z0.qiniup.com/`

      let formData = new FormData()
      formData.append('file', file.raw)

      formData.append('token', upToken)
      formData.append('key', fileName)

      const response = await axios.post(action, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      console.log('>>> response', response)

      loading.value = false
      if (response.status === 200) {
        const imgUrl = `https://image.liwuhez.com/${response.data?.key}`

        saveImg({
          cidOne: selectedCategory.value.parentId,
          cidTwo: selectedCategory.value.cid,
          imgName: file.name,
          imgUrl,
          imgSize: `${X}X${Y}`, //图片尺寸
          fileSize: convertBytes(file.size) //文件大小
        }).then((res) => {
          ElMessage.success('上传成功')
          getList()
        })
      }
    }
  } catch (error) {
    console.log(error)
    ElMessage.error('上传失败')
    loading.value = false
  }
}

const onSelectImage = (img) => {
  selectedImage.value = img

  getGalleryDetail()
}

const downloadImage = () => {
  const link = document.createElement('a')
  link.href = selectedImage.value.imgUrl
  link.download = selectedImage.value.imgName
  link.click()
}

const deleteImage = () => {
  ElMessageBox.confirm('是否确认删除名称为"' + selectedImage.value.imgName + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    deleteImg(selectedImage.value.imgId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
  })
}

const galleryDetailVisible = ref()
const galleryDetailData = ref()
const editImage = () => {
  galleryDetailVisible.value = true
}

const getGalleryDetail = () => {
  nextTick(() => {
    if (!selectedImage.value?.imgId) return
    queryImgInfo(selectedImage.value.imgId).then((res) => {
      if (res.resCode === '200') {
        galleryDetailData.value = res.data || {}
      }
    })
  })
}

const getCategoryList = () => {
  return queryImgCategoryList({}).then((res) => {
    if (res.resCode === '200') {
      categories.value = res.data || []
      const _selectFirst = res.data.find((item) => item?.children.length > 0)?.children[0]
      selectedCategory.value = _selectFirst || {}
    }
  })
}
const getList = () => {
  loading.value = true

  queryImgList(
    Object.assign(
      {
        pageNum: pageNum.value,
        pageSize
      },
      {
        cidOne: selectedCategory.value.parentId,
        cidTwo: selectedCategory.value.cid
      },
      {
        imgName: searchKeyword.value
      }
    )
  ).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      imagesList.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
      selectedImage.value = response.data?.list[0]
      getGalleryDetail()
    }
  })
}

onMounted(async () => {
  await getCategoryList()

  nextTick(() => {
    getList()
  })
})

defineExpose({
  getData: () => selectedImage.value?.imgUrl
})
</script>

<style lang="scss" scoped>
.image-library {
  margin: 20px;
}
.min-height,
.min-height > .el-card {
  min-height: 750px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  button {
    padding: 10px;
  }
}
.search-upload {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}
.search-input {
  flex: 1;
}
.upload-btn {
  margin-left: 10px;
}
.selected-image {
  border: 1px solid #13ce66;
  border-radius: 6px;
}
.image-card {
  margin-bottom: 20px;
  cursor: pointer;
  position: relative;
  .label {
    width: 46px;
    height: 26px;
    background-color: #13ce66;
    color: #ffffff;
    transform: rotate(45deg);
    text-align: center;
    position: absolute;
    right: -17px;
    top: -7px;
    .icon-success {
      font-size: 20px;
      transform: translateY(5px) rotate(-45deg);
    }
  }
}
.image-preview {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.image-info {
  margin-top: 10px;
  font-size: 12px;
}
.image-preview-detail {
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.pagination {
  text-align: right;
  margin-top: 20px;
}

.name {
  font-size: 16px;
  line-height: 1.5;
  color: #333;
}

.subtitle {
  color: #666;
  font-size: 14px;
  line-height: 2;
}
.date {
  color: #666;
  font-size: 12px;
}
.info {
  line-height: 2;
}

.search-btn {
  border-color: var(--el-button-bg-color) !important;
  background-color: var(--el-button-bg-color) !important;
  color: #fff !important;
  border-radius: 0 4px 4px 0px;
}
.tree-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  &.active {
    color: var(--el-color-primary);
  }
}
.title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}
.right {
  flex-shrink: 0;
  margin-left: 10px;
  .el-button {
    padding: 10px;
    margin-left: 0;
  }
}
</style>
