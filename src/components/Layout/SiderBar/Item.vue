<script>
import { defineComponent, h } from 'vue'
import SvgIcon from '@/components/SvgIcon/index.vue'

export default defineComponent({
  name: 'MenuItem',
  props: {
    icon: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
  },
  render() {
    const vnodes = []
    if (this.icon) {
      if (this.icon.includes('el-icon')) {
        vnodes.push(h('i', { class: [this.icon, 'sub-el-icon'] }))
      } else {
        vnodes.push(h(SvgIcon, { iconClass: this.icon }))
      }
    }

    if (this.title) {
      vnodes.push(h('span', { slot: 'title' }, this.title))
    }

    return vnodes
  }
})
</script>

<style scoped>
.sub-el-icon {
  color: currentColor;
  width: 1em;
  height: 1em;
}
</style>
