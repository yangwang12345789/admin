<template>
  <div :class="{ gray: disabled, wrap: true, wrap2: true, card: type === 'picture-card' }">
    <div v-if="tips" class="upload-tip">
      <el-icon><WarningFilled /></el-icon> {{ tips }}
    </div>
    <template v-if="type === 'picture-card'">
      <div class="flex picture-card">
        <div
          v-for="(item, index) in fileList"
          :key="item.fileUrl"
          class="image-item"
          @mouseover.prevent="isHover = true"
          @mouseleave.prevent="isHover = false"
        >
          <template v-if="isImage(item.fileUrl)">
            <img v-if="item.fileUrl" :src="item.fileUrl" class="avatar" />
          </template>
          <div class="file" v-else>
            <el-icon style="font-size: 80px; color: #999; line-height: 106px"><Document /></el-icon>
            <div style="line-height: 18px">
              {{ item.fileName ? item.fileName : getFilenameFromPath(item.fileUrl) }}
            </div>
          </div>
          <div v-show="isHover" class="mask">
            <el-icon
              v-if="isImage(item.fileUrl)"
              class="preview"
              @click="handlePictureCardPreview(item)"
            >
              <ZoomIn />
            </el-icon>
            <el-icon v-else-if="['pdf'].includes(item.fileName?.split('.')[1])" class="preview">
              <PdfPreviewDialog :file="item">
                <ZoomIn />
              </PdfPreviewDialog>
            </el-icon>
            <el-icon v-if="!isImage(item.fileUrl)" class="preview" @click="handleDownload(item)">
              <Download />
            </el-icon>
            <el-icon v-show="!disabled" class="bin" @click="handleRemove(index)"
              ><Delete
            /></el-icon>
          </div>
        </div>

        <el-upload
          v-if="fileList.length < limit && !loading"
          multiple
          drag
          :limit="limit"
          :list-type="type"
          :accept="accept"
          :headers="headers"
          :action="action"
          :file-list="fileList"
          :on-success="onSuccess"
          :before-upload="beforeUploadHandle"
          :disabled="disabled"
        >
          <template #default>
            <el-icon><Plus /></el-icon>
          </template>
        </el-upload>
      </div>
    </template>
    <div v-loading="loading" element-loading-text="上传中..." v-else>
      <el-upload
        v-if="fileList.length < limit"
        ref="fileRef"
        multiple
        drag
        :limit="limit"
        :list-type="type"
        :accept="accept"
        :headers="headers"
        :action="action"
        :file-list="fileList"
        :on-success="onSuccess"
        :before-upload="beforeUploadHandle"
        :disabled="disabled"
      >
        <template #default>
          <el-button icon="plus">上传附件</el-button>
        </template>
      </el-upload>
      <div class="text-left" v-for="(item, index) in fileList" :key="item.fileUrl">
        <el-icon><Document /></el-icon>
        <span class="name">{{
          item.fileName ? item.fileName : getFilenameFromPath(item.fileUrl)
        }}</span>
        <span v-if="isImage(item.fileUrl)" class="link" @click="handlePictureCardPreview(item)">
          <el-icon><ZoomIn /></el-icon>
        </span>
        <template v-else-if="['pdf'].includes(item.fileName?.split('.')[1])">
          <PdfPreviewDialog :file="item">
            <ZoomIn />
          </PdfPreviewDialog>
        </template>
        <span v-if="!isImage(item.fileUrl)" class="link" @click="handleDownload(item)">
          <el-icon><Download /></el-icon>
        </span>
        <span v-show="!disabled" class="delete" @click.stop="handleRemove(index)">
          <el-icon><Delete /></el-icon>
        </span>
      </div>
    </div>
    <slot></slot>
  </div>
  <el-dialog :align-center="true" v-model="dialogVisible" style="text-align: center">
    <img :src="dialogVisibleImgSrc" alt="Preview Image" />
  </el-dialog>
</template>

<script setup>
import { getToken } from '@/utils/auth'
import { ElMessage } from 'element-plus'
import { nextTick, ref } from 'vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { convertToHttps } from '@/utils'

const loading = ref(false)
const getFilenameFromPath = (filepath) => {
  if (!filepath) return
  return filepath.split('/').pop().split('\\').pop()
}
const props = defineProps({
  modelValue: {
    default: []
  },
  tips: {
    type: String,
    default: ''
  },
  accept: {
    type: String,
    default: ''
  },
  url: {
    type: String,
    default: '/oss/updateFile'
  },
  size: {
    type: Number,
    default: 20
  },
  limit: {
    type: Number,
    default: 20
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'text'
  }
})
const fileRef = ref()
const action = VITE_APP_BASE_API + props.url
const emit = defineEmits(['update:modelValue', 'onSuccess'])
const headers = {
  adminlogintoken: getToken()
}
const isHover = ref(false)
const fileList = ref([])

const isImage = (url = '') => {
  if (url === null) return true

  return url.indexOf('.png') > -1 || url.indexOf('.jpg') > -1 || url.indexOf('.jpeg') > -1
}
const onSuccess = (response, file, filelist) => {
  loading.value = false
  console.log('>>>> onSuccess', fileList)
  if (response && response.resCode == '200') {
    ElMessage.success('上传成功')

    fileList.value.forEach((item, index) => {
      if (item.uid == file.uid) {
        // 与正确顺序的UID进行比对，添加进将要上传后台的数组
        fileList.value.splice(index, 1, {
          fileUrl: response.data.fileUrl || response.data.addressUrl,
          fileName: file.name
        })
      }
    })
    nextTick(() => {
      fileList.value = fileList.value.slice(0, props.limit)
      emit('update:modelValue', fileList.value.slice(0, props.limit))
      emit('onSuccess', response.data)
    })
  } else {
    fileRef.value?.clearFiles()
    ElMessage.error(response.msg)
  }
}
// 上传之前
const beforeUploadHandle = async (file) => {
  console.log('>>>> beforeUploadHandle')
  if (file.name == undefined) {
    ElMessage('请选择要上传的文件！')
    return false
  }

  const isLt1M = file.size / 1024 / 1024 < props.size

  if (!isLt1M) {
    ElMessage(`上传文件大小不能超过 ${props.size}MB!`)
    return false
  }

  fileList.value.push(file)

  loading.value = true
  return true
}
const handleRemove = (index) => {
  fileList.value.splice(index, 1)
  dialogVisible.value = false
  nextTick(() => {
    emit('update:modelValue', fileList.value)
    emit('onSuccess')
  })
}
const handleDownload = (file) => {
  const a = document.createElement('a')
  a.href = convertToHttps(file.fileUrl)
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}
const dialogVisible = ref(false)
const dialogVisibleImgSrc = ref('')
const handlePictureCardPreview = (file) => {
  dialogVisibleImgSrc.value = file.fileUrl
  dialogVisible.value = true
}

defineExpose({
  setFileList: (fileArray) => {
    if (!Array.isArray(fileArray)) {
      fileList.value = []
      return
    }
    fileList.value = fileArray
  }
})
</script>
<style lang="scss">
.wrap2 {
  .el-upload {
    display: inline-block;
  }
  .el-upload-list__item.is-success {
    display: none;
  }
  .flex {
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    .el-upload {
      margin-right: 10px;
      margin-bottom: 10px;
    }
  }
  .el-upload--picture-card {
    display: flex;
    .el-icon {
      font-size: 28px;
      color: var(--el-border-color);
    }
  }
  .el-upload-dragger {
    padding: 0;
    border: none;
    text-align: left;
    background-color: transparent !important;
  }
  &.gray.card .el-upload-dragger {
    background-color: transparent !important;
  }
}
</style>
<style lang="sass" scoped>
.wrap
  position: relative
  .avatar
    width: 100%
    height: 100%
  .image-item
      position: relative
      width: 148px
      height: 148px
      margin-right: 10px
      margin-bottom: 10px
      border: 1px solid #c0ccda
      border-radius: 6px
      .file
        padding: 5px
        text-align: center
      .mask
        position: absolute
        left: 0
        right: 0
        top: 0
        bottom: 0
        cursor: pointer
        border-radius: 6px
        background-color: rgba(0, 0, 0, 0.5)
        display: flex
        align-items: center
        justify-content: space-around
        .bin
          color: #FFFFFF
          font-size: 20px
        .preview
          color: #FFFFFF
          font-size: 20px
</style>
<style lang="scss" scoped>
.wrap {
  width: 100%;
  .delete,
  .link {
    padding: 0 10px;
    display: flex;
    align-items: center;
    cursor: pointer;
  }
  .link {
    color: #4d88fe;
  }
  .delete {
    color: red;
  }
  .text-left {
    text-align: left;
    display: flex;
    align-items: flex-start;
    line-height: 1.2;
    margin-bottom: 5px;
    .name {
      width: 300px;
      word-break: break-all;
      margin-left: 2px;
    }
  }
  .el-upload-list {
    margin: 0;
  }
}
</style>
