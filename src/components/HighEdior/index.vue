<template>
  <div class="m-wangEditor">
    <Toolbar
      style="border-bottom: 1px solid #ccc"
      :editor="editorRef"
      :default-config="toolbarConfig"
      :mode="mode"
    />
    <Editor
      v-model="valueHtml"
      class="editor-content'"
      style="height: 300px; overflow-y: hidden"
      :default-config="editorConfig"
      :mode="mode"
      @on-created="handleCreated"
      @onChange="handleChange"
    />
  </div>
</template>
<script setup>
// 引入 wangEditor
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import '@wangeditor/editor/dist/css/style.css' // 引入 css
import { onBeforeUnmount, shallowRef, ref, computed } from 'vue'
import { action } from '@/utils/getEnv'
// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef()
const toolbarConfig = {
  excludeKeys: ['insertVideo', 'uploadVideo', 'group-video', 'fullScreen']
}

const editorConfig = {
  maxLength: 2000,
  autoFocus: false,
  placeholder: '请输入内容...',
  MENU_CONF: {
    uploadImage: {
      server: action,
      fieldName: 'file',
      customInsert(res, insertFn) {
        insertFn(res.data.fileUrl, '', res.data.fileUrl)
      }
    }
  }
}

// 内容 HTML
const mode = ref('default')
let emit = defineEmits(['update:modelValue'])
let props = defineProps({
  modelValue: String,
  default: ``
})

const handleCreated = (editor) => {
  editorRef.value = editor // 记录 editor 实例，重要！

  editor.getMenuConfig('uploadImage')

  editorConfig.MENU_CONF['uploadImage'] = {
    server: '/apis/upload-image',
    fieldName: 'custom-field-name'
  }
}
const handleChange = (editor) => {
  // console.log('change:', editor.children)
}
const valueHtml = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    // 防止富文本内容为空时，校验失败
    if (editorRef.value.isEmpty()) val = ''
    emit('update:modelValue', val)
  }
})

// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
  // 调用销毁 API 对当前编辑器实例进行销毁
  const editor = editorRef.value
  if (editor == null) {
    return
  }
  editor.destroy()
})

defineExpose({
  setReadOnly: (val) => {
    if (val) {
      editorRef.value.disable()
      return
    }
    editorRef.value.enable()
  }
})
</script>
<style lang="scss" scoped>
.m-wangEditor {
  z-index: 99;
  width: 100%;
  border: 1px solid #cccccc;
  .editor-toolbar {
    border-bottom: 1px solid #cccccc;
  }
  .editor-content {
    overflow-y: hidden;
  }
}
</style>
