<template>
  <canvas ref="canvasRef" />
</template>

<script setup>
import { onMounted, watch, ref } from 'vue'
import QRCode from 'qrcode'

const props = defineProps({
  text: {
    type: [String, undefined]
  },
  size: {
    type: Number,
    default: 100 // 显示大小（最终视觉大小）
  },
  logo: {
    type: String,
    default: ''
  },
  logoSizeRatio: {
    type: Number,
    default: 0.2 // logo 占比二维码尺寸的比例
  },
  scaleFactor: {
    type: Number,
    default: 1 // 生成时的放大倍数（用于高清）
  }
})

const canvasRef = ref(null)

const drawQRCode = async () => {
  const canvas = canvasRef.value
  if (!canvas || !props.text) return

  const realSize = props.size * props.scaleFactor // 实际生成像素尺寸

  // 生成二维码
  await QRCode.toCanvas(canvas, props.text, {
    width: realSize,
    margin: 1,
    errorCorrectionLevel: 'H',
    color: {
      dark: '#000000',
      light: '#ffffff'
    }
  })

  // 设置 canvas 的视觉大小为原始尺寸
  canvas.style.width = props.size + 'px'
  canvas.style.height = props.size + 'px'

  // 插入 logo
  if (props.logo) {
    const ctx = canvas.getContext('2d')
    const logoImg = new Image()
    logoImg.crossOrigin = 'anonymous'
    logoImg.onload = () => {
      const logoSize = realSize * props.logoSizeRatio
      const x = (realSize - logoSize) / 2
      const y = (realSize - logoSize) / 2

      // 圆角白底
      const radius = logoSize * 0.15
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.moveTo(x + radius, y)
      ctx.lineTo(x + logoSize - radius, y)
      ctx.quadraticCurveTo(x + logoSize, y, x + logoSize, y + radius)
      ctx.lineTo(x + logoSize, y + logoSize - radius)
      ctx.quadraticCurveTo(x + logoSize, y + logoSize, x + logoSize - radius, y + logoSize)
      ctx.lineTo(x + radius, y + logoSize)
      ctx.quadraticCurveTo(x, y + logoSize, x, y + logoSize - radius)
      ctx.lineTo(x, y + radius)
      ctx.quadraticCurveTo(x, y, x + radius, y)
      ctx.closePath()
      ctx.fill()

      // 插入 logo
      ctx.drawImage(logoImg, x, y, logoSize, logoSize)
    }
    logoImg.src = props.logo
  }
}

onMounted(drawQRCode)
watch(() => [props.text, props.logo], drawQRCode)
</script>
