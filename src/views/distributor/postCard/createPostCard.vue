<template>
  <div class="poster-wrapper">
    <!-- 海报画布 -->
    <div ref="posterRef" class="poster-canvas">
      <img class="img" :src="logo1" width="100%" />
      <div class="name ell-row-1">{{ product.postGoodsName || '商品名称' }}</div>
      <img class="img" :src="logo2" width="100%" />
      <!-- 为确保图片加载时设置 crossOrigin，尽管产品背景图已转为 Base64 -->
      <img
        v-if="product.posterGoodsUrl"
        :src="product.posterGoodsUrl"
        class="bg"
        crossorigin="anonymous"
        alt="我是商品图片"
      />
      <div v-else class="bg-empty"></div>
      <div class="flex">
        <div class="left">
          <div class="info info1">{{ product.sellingPointOne || '商品卖点1' }}</div>
          <div class="info info2">{{ product.sellingPointTwo || '商品卖点2' }}</div>
          <div class="price">市场价：¥{{ product.mallGoodsPrice }}</div>
          <div class="id">海报编码:{{ product.posterNo }}</div>
        </div>
        <div class="right">
          <div class="qr-code" v-show="product.qrCodeUrl">
            <QRCodeWithLogo
              :scaleFactor="scaleFactor"
              :text="product.qrCodeUrl"
              :logo="logoUrl"
              :size="60"
              :logoSizeRatio="0.2"
            />
          </div>
          <div v-show="!product.qrCodeUrl" class="qr-code-empty"></div>
          <div class="sao">扫描二维码购买</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, watchEffect } from 'vue'
import html2canvas from 'html2canvas'
import QRCode from 'qrcode'
import logo1 from '../../../assets/images/postcard/logo.png'
import logo2 from '../../../assets/images/postcard/logo2.png'
import logoUrl from '@/assets/images/white_logo.png'
import QRCodeWithLogo from '@/components/QRCodeWithLogo/index.vue'
import { isEmpty } from 'lodash'

const props = defineProps(['data'])
// 组件名称
defineOptions({
  name: 'PostCard'
})
const scaleFactor = 7158 / 430
// 响应式数据
const posterRef = ref(null)
const qrCode = ref('')
const product = ref({})

// 工具函数：加载图片并转换为 Base64
const getImageDataURL = (url) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    // 设置匿名跨域
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      // 创建临时 canvas，将图片绘制进去转换为 Base64 格式
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      try {
        const dataURL = canvas.toDataURL('image/png')
        resolve(dataURL)
      } catch (error) {
        reject(error)
      }
    }
    img.onerror = (err) => {
      reject(err)
    }
    img.src = url
  })
}

// 生成高分辨率海报
const generatePoster = async () => {
  if (isEmpty(product.value)) return
  try {
    await nextTick()
    // 目标打印尺寸：宽 7158px（根据实际设计图调整），预览宽度为 posterRef 的宽度
    const previewWidth = posterRef.value.offsetWidth
    const targetWidth = 7158
    const scaleFactor = targetWidth / previewWidth

    // 使用 html2canvas 截图，直接设置 scale 为计算出的 scaleFactor
    const canvas = await html2canvas(posterRef.value, {
      scale: scaleFactor,
      useCORS: true,
      backgroundColor: null
    })

    // 直接将生成的 canvas 转换为 Base64 输出
    return canvas.toDataURL('image/png')
  } catch (error) {
    console.error('生成海报失败:', error)
  } finally {
  }
}

watchEffect(() => {
  product.value = props.data
})

defineExpose({
  onCreate: async () => {
    return await generatePoster()
  }
})
</script>

<style scoped lang="scss">
.poster-wrapper {
  margin: 20px auto;
  box-sizing: border-box;
  width: 430px;
  color: #680002;
}

.poster-canvas {
  position: relative;
  width: 430px;
  height: 642px;
  background: #fff;
  box-sizing: border-box;
  /* 内部 padding 可根据需要调整，注意不要影响最终的输出区域 */
  padding: 26px;
  background-color: #f8f2e4;
}
.img {
  display: block;
}
.bg,
.bg-empty {
  margin: 16px auto;
  width: 378px;
  height: 318px;
}
.bg {
  display: block;
}
.bg-empty {
  display: block;
  border: solid 1px #680002;
}

.name {
  font-family: 'CustomFontA';
  font-size: 42px;
  line-height: 70px;
  font-weight: 500;
  word-break: keep-all;
  text-align: center;
}

.flex {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.left {
  flex: 1;
  overflow: hidden;
}
.right {
  flex-shrink: 0;
}
.info {
  white-space: nowrap; /* 禁止换行 */
  overflow: hidden; /* 隐藏溢出内容 */
  text-overflow: ellipsis; /* 显示省略号 */
}
.info1 {
  font-size: 12px;
  font-family: 'CustomFontB';
  word-break: keep-all;
}
.info2 {
  font-size: 28px;
  font-family: 'CustomFontA';
  word-break: keep-all;
  font-weight: 560;
  line-height: 1.5;
}
.price {
  font-size: 18px;
  font-family: 'CustomFontA';
  margin-bottom: 10px;
}
.id {
  font-size: 8px;
  font-family: 'CustomFontB';
}
.qr-code {
  border: solid 2px #e21734;
  border-radius: 8px;
  box-sizing: border-box;
  padding: 5px;
  display: flex;
  align-content: center;
  justify-content: center;
}
.sao,
.qr-code-empty {
  width: 74px;
}
.qr-code-empty {
  height: 74px;
  border: solid 2px #e21734;
  border-radius: 8px;
}
.sao {
  font-size: 10px;
  font-family: 'CustomFontB';
  text-align: center;
  margin-top: 5px;
}

.controls {
  display: flex;
  gap: 15px;
  margin-top: 20px;
  justify-content: center;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>

<style scope>
@font-face {
  font-family: 'CustomFontA';
  src: url('../../../assets/font/font.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
  font-display: swap; /* 优先显示备用字体 */
}

@font-face {
  font-family: 'CustomFontB';
  src: url('../../../assets/font/SourceHanSansSC-Medium.otf') format('opentype');
  font-weight: normal;
  font-style: normal;
  font-display: swap; /* 优先显示备用字体 */
}
</style>
