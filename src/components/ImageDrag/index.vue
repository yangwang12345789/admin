<template>
  <div class="com-image-drag">
    <div v-if="tips" class="upload-tip">
      <el-icon><WarningFilled /></el-icon><span> {{ tips }}</span>
    </div>
    <div class="button-list">
      <el-button
        v-if="!drag_open"
        :disabled="banner_list.length <= 1"
        link
        type="primary"
        @click="openDrag"
        >拖拽</el-button
      >
      <el-button v-if="drag_open" link type="primary" @click="save">保存</el-button>
      <el-button v-if="drag_open" link class="operation-error" @click="cancle">取消</el-button>
    </div>
    <div class="image-list">
      <!-- 拖拽层 -->
      <div v-if="drag_open" class="list-wrap">
        <draggable
          item-key="fileUrl"
          @start="drag = true"
          @end="drag = false"
          v-model="banner_list"
          :animation="150"
          ghostClass="sortable-ghost"
        >
          <template #item="{ element }">
            <img :src="element.fileUrl" class="image-item" />
          </template>
        </draggable>
      </div>
      <!-- 展示层 -->
      <div v-else class="list-wrap">
        <div
          v-for="($item, $index) in banner_list"
          :key="$item.fileUrl"
          class="image-item"
          @mouseover.prevent="$item.is_hover = true"
          @mouseleave.prevent="$item.is_hover = false"
        >
          <img v-if="$item.fileUrl" :src="$item.fileUrl" width="100%" height="100%" />
          <div v-show="!$item.is_hover" class="label">
            <el-icon class="icon-success"><Check /></el-icon>
          </div>
          <div v-show="$item.is_hover" class="mask">
            <el-icon class="preview" @click="handlePictureCardPreview($index, $item.fileUrl)">
              <ZoomIn />
            </el-icon>
            <el-icon v-if="!disabled" class="bin" @click="deleteImage($index)"><Delete /></el-icon>
          </div>
        </div>
        <!-- 预览图片 -->
        <el-dialog :align-center="true" v-model="dialogVisibleimg" append-to-body>
          <img width="100%" :src="dialogImageUrl" alt="" />
        </el-dialog>
        <!-- 上传组件 -->
        <el-upload
          drag
          multiple
          v-show="limit === 0 || banner_list.length < limit"
          list-type="picture-card"
          class="upload-machine"
          accept=".jpg,.jpeg,.png"
          :show-file-list="false"
          :disabled="drag_open || isUploading || disabled"
          :on-error="onError"
          :on-success="onSuccess"
          :action="action"
          :headers="headers"
          :before-upload="beforeUploadHandle"
        >
          <el-icon><Plus /></el-icon>
        </el-upload>
      </div>
    </div>
  </div>
</template>

<script setup>
import draggable from 'vuedraggable-es'
import { ElMessage, ElLoading } from 'element-plus'
import { ref, unref } from 'vue'
import { getToken } from '@/utils/auth'
import { VITE_APP_BASE_API } from '@/utils/getEnv'

const props = defineProps({
  modelValue: {
    default: () => []
  },
  limit: {
    type: Number,
    default: 0
  },
  tips: {
    type: String
  },
  size: {
    type: Number,
    default: 20
  },
  url: {
    type: String,
    default: '/oss/updateFile'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'onSuccess'])
const fileRef = ref()
const banner_list = ref([])
const file_list = ref([])
const drag = ref(false)
const drag_open = ref(false)
const dialogVisibleimg = ref(false)
const dialogImageUrl = ref('')
const isUploading = ref(false) // 控制上传按钮状态
const headers = {
  centerlogintoken: getToken()
}
const action = `${VITE_APP_BASE_API}${props.url}`

// 上传前的校验
const beforeUploadHandle = (file) => {
  if (!file.name) {
    ElMessage.error('请选择要上传的文件！')
    return false
  }

  const isLt1M = file.size / 1024 / 1024 < props.size
  if (!isLt1M) {
    ElMessage.error(`上传文件大小不能超过 ${props.size}MB!`)
    return false
  }

  banner_list.value.push(file)

  return true
}

// 上传成功
const onSuccess = (res, file) => {
  if (res.resCode === '200') {
    banner_list.value.forEach((item, index) => {
      if (item.uid == file.uid) {
        // 与正确顺序的UID进行比对，添加进将要上传后台的数组
        banner_list.value.splice(index, 1, {
          fileUrl: res.data.fileUrl,
          is_hover: false
        })
      }
    })
    banner_list.value = banner_list.value.slice(0, props.limit)
    emit('update:modelValue', banner_list.value.slice(0, props.limit))
    emit('onSuccess')
  }
}

// 上传失败
const onError = () => {
  ElMessage.error('上传失败，请重新上传')
}

// 删除图片
const deleteImage = (i) => {
  banner_list.value.splice(i, 1)
  fileRef.value?.clearFiles()
  emit('update:modelValue', banner_list.value)
}

// 预览图片
const handlePictureCardPreview = (i, fileUrl) => {
  dialogImageUrl.value = fileUrl
  dialogVisibleimg.value = true
}

// 开启拖拽
const openDrag = () => {
  file_list.value = JSON.parse(JSON.stringify(unref(banner_list.value)))
  drag_open.value = true
}

// 取消拖拽
const cancle = () => {
  banner_list.value = file_list.value
  drag_open.value = false
}

// 拖拽保存
const save = () => {
  emit('update:modelValue', banner_list.value)
  drag_open.value = false
}

defineExpose({
  setBannerList: (file) => {
    if (!file) {
      banner_list.value = []
      return
    }
    banner_list.value = file.split(',').map((fileUrl) => ({
      fileUrl,
      is_hover: false
    }))
    emit('update:modelValue', banner_list.value)
  }
})
</script>

<style lang="scss">
.com-image-drag {
  .el-upload.is-drag {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .el-upload-dragger {
    padding: 0;
    background: transparent;
    border: none;
    .el-icon {
      font-size: 28px;
      color: var(--el-border-color);
    }
  }
}
</style>
<style lang="sass" scoped>
.com-image-drag
  width: 100%
  &:after
      display: block
      clear: both
      content: ""
  .upload-tip
    margin-top: 5px
  .image-list
    &:after
      display: block
      clear: both
      content: ""
    .image-item
      width: 148px
      height: 148px
      position: relative
      margin-right: 10px
      margin-bottom: 10px
      border: 1px solid #c0ccda
      background-size: 100% 100%
      border-radius: 6px
      float: left
      overflow: hidden
      cursor: pointer
      position: relative
      .label
        width: 46px
        height: 26px
        background-color: #13ce66
        color: #FFFFFF
        transform: rotate(45deg)
        text-align: center
        position: absolute
        right: -17px
        top: -7px
        .icon-success
          transform: rotate(-45deg)
      .mask
        position: absolute
        left: 0
        top: 0
        width: 148px
        height: 148px
        border-radius: 6px
        background-color: rgba(0, 0, 0, 0.5)
        display: flex
        align-items: center
        justify-content: center
        .bin
          color: #FFFFFF
          font-size: 20px
        .preview
          color: #FFFFFF
          font-size: 20px
          margin-right: 20px
  .upload-machine
    /* float: left */
</style>
