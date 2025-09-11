<template>
  <div :class="{ gray: disabled, wrap: true, wrap1: true }">
    <div v-if="tips" class="upload-tip">
      <el-icon><WarningFilled /></el-icon> {{ tips }}
    </div>
    <div class="relative">
      <el-upload
        drag
        class="avatar-uploader"
        :list-type="listType"
        accept=".jpg,.jpeg,.png,.svg"
        :multiple="multiple"
        :show-file-list="false"
        :headers="headers"
        :action="action"
        :on-success="onSuccess"
        :before-upload="beforeUploadHandle"
        :disabled="disabled"
      >
        <img
          v-if="imageUrl"
          :src="imageUrl"
          class="avatar"
          :style="{
            width: `${imageSize}px`,
            height: `${imageSize}px`
          }"
        />
        <el-icon v-else-if="listType === 'picture-card'"><Plus /></el-icon>
        <el-button v-else type="primary" plain :disabled="disabled">上传</el-button>
      </el-upload>
      <div
        class="image-item"
        v-if="!!imageUrl"
        :style="{
          width: `${imageSize}px`,
          height: `${imageSize}px`
        }"
        @mouseover.prevent="isHover = true"
        @mouseleave.prevent="isHover = false"
      >
        <div v-show="!isHover" class="label">
          <el-icon class="icon-success"><Check /></el-icon>
        </div>
        <div v-show="isHover" class="mask">
          <el-icon class="preview" @click="handlePictureCardPreview">
            <ZoomIn />
          </el-icon>
          <el-icon v-if="!disabled" class="bin" @click="handleRemove"><Delete /></el-icon>
        </div>
      </div>
    </div>

    <el-dialog :align-center="true" v-model="dialogVisible" append-to-body>
      <img w-full width="100%" :src="modelValue" alt="Preview Image" />
    </el-dialog>
  </div>
</template>

<script setup>
import { getToken } from '@/utils/auth'
import { ElMessageBox, ElMessage } from 'element-plus'
import { computed, ref } from 'vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  multiple: {
    default: false
  },
  isNeedWhite: {
    type: Boolean,
    default: false
  },
  tips: {
    type: String,
    default: ''
  },
  url: {
    type: String,
    default: '/oss/updateFile'
  },
  size: {
    type: Number,
    default: 2
  },
  disabled: {
    type: Boolean,
    default: false
  },
  imageSize: {
    type: Number,
    default: 148
  },
  listType: {
    type: String,
    default: 'picture-card'
  }
})
const action = VITE_APP_BASE_API + props.url

const emit = defineEmits(['update:modelValue', 'onSuccess'])
const headers = {
  adminlogintoken: getToken()
}
const imageUrl = ref(props.modelValue)
const isHover = ref(false)

const checkCornersForWhite = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = function (e) {
      const image = new Image()
      image.src = e.target.result

      image.onload = function () {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = image.width
        canvas.height = image.height
        ctx.drawImage(image, 0, 0, image.width, image.height)

        const corners = [
          { x: 1, y: 1 }, // 左上角
          { x: image.width - 1, y: 1 }, // 右上角
          { x: 1, y: image.height - 1 }, // 左下角
          { x: image.width - 1, y: image.height - 1 } // 右下角
        ]
        const cornerColors = corners.map(({ x, y }) => {
          const pixel = ctx.getImageData(x, y, 1, 1).data
          return `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`
        })

        const whiteArr = cornerColors.filter(
          (color) => color === 'rgb(255, 255, 255)' || color === 'rgba(255, 255, 255, 0)'
        )
        const isWhite = whiteArr.length >= 2

        if (isWhite) {
          console.log('四个角都是白色', cornerColors)
          resolve(true)
        } else {
          console.log('四个角不都是白色', cornerColors)
          ElMessageBox.confirm('商品主图为非白底图，可能会审核驳回，是否继续提交', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              // 点击确认
              resolve(true)
            })
            .catch(() => {
              // 点击取消
              resolve(false)
            })
        }
      }
    }

    reader.onerror = function (error) {
      reject(error)
    }

    reader.readAsDataURL(file)
  })
}
const onSuccess = (response, file, fileList) => {
  console.log('>>>> onSuccess')
  if (response && response.resCode == '200') {
    imageUrl.value = response.data.fileUrl
    emit('update:modelValue', response.data.fileUrl)
    emit('onSuccess')
  } else {
    ElMessage.error(response.msg)
  }
}
// 上传之前
const beforeUploadHandle = async (file) => {
  console.log('>>>> beforeUploadHandle')
  if (file.name == undefined) {
    ElMessage.error('请选择要上传的文件！')
    return false
  }

  const isLt1M = file.size / 1024 / 1024 < props.size
  if (!isLt1M) {
    ElMessage.error(`上传文件大小不能超过 ${props.size}MB!`)
    return false
  }
  if (props.isNeedWhite) {
    const isWhite = await checkCornersForWhite(file)
    console.log('>>> isWhite', isWhite)
    return isWhite
  }
  return true
}

const handleRemove = (file) => {
  dialogVisible.value = false
  imageUrl.value = ''
  emit('update:modelValue', '')
  emit('onSuccess')
}
const dialogVisible = ref(false)
const handlePictureCardPreview = (uploadFile) => {
  dialogVisible.value = true
}

defineExpose({
  setFileList: (fileUrl) => {
    imageUrl.value = fileUrl
    emit('update:modelValue', fileUrl)
  }
})
</script>
<style lang="scss">
.wrap1 {
  .el-upload-dragger {
    width: 100%;
    height: 100%;
    border: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #fafafa;
    .el-icon {
      font-size: 28px;
      color: var(--el-border-color);
    }
  }
  &.gray .el-upload-dragger {
    background-color: transparent !important;
  }
}
</style>

<style lang="sass" scoped>
.wrap
  position: relative
  .image-item
      position: absolute
      left:0
      top:0
      margin-right: 10px
      margin-bottom: 10px
      border: 1px solid #c0ccda
      background-size: 100% 100%
      border-radius: 6px
      float: left
      overflow: hidden
      cursor: pointer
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
        width: 100%
        height: 100%
        border-radius: 6px
        background-color: rgba(0, 0, 0, 0.5)
        position: relative
        display: flex
        align-items: center
        justify-content: center
        .bin
          color: #FFFFFF
          font-size: 20px
          margin-left: 20px
        .preview
          color: #FFFFFF
          font-size: 20px
</style>
