<template>
  <div class="iframe-container">
    <iframe :src="url" :width="width" :height="height" frameborder="0" allowfullscreen></iframe>
  </div>
</template>

<script>
export default {
  name: 'IframeComponent',
  props: {
    url: {
      type: String,
      required: true
    },
    width: {
      type: String,
      required: true
    },
    height: {
      type: String,
      default: '100%'
    }
  }
}
</script>
