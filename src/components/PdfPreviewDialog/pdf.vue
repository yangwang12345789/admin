<script setup>
import { onMounted, ref } from 'vue'
import { VuePdf, createLoadingTask } from 'vue3-pdfjs/esm'

const props=defineProps(['src'])
const numOfPages = ref(0)

onMounted(() => {
  const loadingTask = createLoadingTask(props.src)
  loadingTask.promise.then((pdf) => {
    numOfPages.value = pdf.numPages
  })
})
</script>

<template>
  <VuePdf v-for="page in numOfPages" :key="page" :src="src" :page="page" />
</template>
