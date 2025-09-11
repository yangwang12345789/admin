<template>
  <QRCodeWithLogo text="https://www.example.com" :logo="logoUrl" :size="300" :logoSizeRatio="0.2" />
</template>

<script setup>
import logoUrl from '@/assets/images/white_logo.png'
import QRCodeWithLogo from '@/components/QRCodeWithLogo/index.vue'
</script>
