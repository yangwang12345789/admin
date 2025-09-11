import 'virtual:svg-icons-register'
import '@/assets/custom-theme/index.css'
import 'normalize.css/normalize.css'
import ElementPlus from 'element-plus'
import 'vant/lib/index.css'
import {
  Button,
  Swipe,
  SwipeItem,
  ActionBar,
  ActionBarButton,
  Popup,
  Stepper,
  Sticky,
  Cell,
  NoticeBar,
  Icon,
  List
} from 'vant'
import '@/styles/element/index.scss'
import '@/styles/index.scss'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { addRouter } from './permission'

const app = createApp(App)

import PageWrapLayout from '@/components/PageWrapLayout/index.vue'
import AutoComplete from '@components/AutoComplete/index.vue'
import Pagination from '@components/Pagination/index.vue'
import TableWithSearchForm from '@components/TableWithSearchForm/index.vue'
import TabTable from '@components/TabTable/index.vue'
import UploadPreviewButton from '@components/UploadPreviewButton/index.vue'
import ImageDrag from '@components/ImageDrag/index.vue'
import IconSelect from '@components/IconSelect/index.vue'
import PdfPreviewDialog from '@components/PdfPreviewDialog/index.vue'
import UploadList from '@components/UploadList/index.vue'
import Input from '@components/Input/index.vue'
import ImagePreviewDialog from '@components/ImagePreviewDialog/index.vue'
import EnumTag from '@components/EnumTag/index.vue'
import HighEdior from '@components/HighEdior/index.vue'
import print from 'vue3-print-nb'
import SvgIcon from '@/components/SvgIcon/index.vue'
import Tooltip from '@/components/Tooltip/index.vue'
import ViewLogButton from '@views/components/viewLogButton.vue'
import ExportExcelDialog from '@views/components/exportExcelDialog.vue'
import hasPermi from '@/directive/hasPermi'

app.config.globalProperties.msgSuccess = function (msg) {
  ElMessage({
    message: msg,
    type: 'success',
    showClose: true
  })
}

app.config.globalProperties.msgError = function (msg) {
  ElMessage({
    message: msg,
    type: 'error',
    showClose: true
  })
}
app.component('svg-icon', SvgIcon)
app.component('PageWrapLayout', PageWrapLayout)
app.component('AutoComplete', AutoComplete)
app.component('Pagination', Pagination)
app.component('TableWithSearchForm', TableWithSearchForm)
app.component('TabTable', TabTable)
app.component('UploadPreviewButton', UploadPreviewButton)
app.component('ImageDrag', ImageDrag)
app.component('IconSelect', IconSelect)
app.component('PdfPreviewDialog', PdfPreviewDialog)
app.component('UploadList', UploadList)
app.component('Input', Input)
app.component('ImagePreviewDialog', ImagePreviewDialog)
app.component('EnumTag', EnumTag)
app.component('HighEdior', HighEdior)
app.component('Tooltip', Tooltip)
app.component('ViewLogButton', ViewLogButton)
app.component('ExportExcelDialog', ExportExcelDialog)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(Button)
app.use(Swipe)
app.use(SwipeItem)
app.use(ActionBar)
app.use(ActionBarButton)
app.use(Popup)
app.use(Stepper)
app.use(Sticky)
app.use(Cell)
app.use(NoticeBar)
app.use(Icon)
app.use(List)

app.use(print)
app.use(createPinia())
app.use(ElementPlus, { zIndex: 3000 })
app.directive('hasPermi', hasPermi)
;(async () => {
  await addRouter()
  app.use(router)
  app.mount('#app')
})()
