<template>
  <div>
    <PdfPreviewDialog :file="file" />
  </div>
</template>
<script setup>
import { ref } from 'vue'
const file = ref({
  fileName: 'xxxx',
  fileUrl: 'http://image.liwuhez.com/gift/20240606/1475999d825643e98e9c4851535430b1.pdf'
})
</script>
