<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
import useAuthStore from '@stores/useAuthStore'
import { CaretBottom } from '@element-plus/icons-vue'
import PswFormDialog from '@components/Layout/PswFormDialog/index.vue'

const userStore = useAuthStore()
const avatar = computed(() => userStore.user?.avatar)
const pswOpen = ref(false)

const onChagnePwd = () => {
  pswOpen.value = true
}

const onLogout = () => {
  userStore.logout()
}
const doLogOut = () => {
  userStore.doLogOut()
}
const toPersonal = () => {
  router.push({
    path: '/profile/index'
  })
}
</script>

<template>
  <div>
    <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click">
      <span class="el-dropdown-link">
        <div class="avatar-wrapper">
          <img :src="avatar + '?imageView2/1/w/80/h/80'" class="user-avatar" />
          <el-icon><CaretBottom /></el-icon>
        </div>
      </span>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="onChagnePwd">
            <span>修改密码</span>
          </el-dropdown-item>
          <!-- <el-dropdown-item>
            <a href="http://www.jarlichina.com/docs/centershowdoc.pdf" target="_blank">操作手册</a>
          </el-dropdown-item> -->
          <el-dropdown-item divided @click="onLogout">
            <span>退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
    <!-- 修改密码对话框 -->
    <PswFormDialog v-model="pswOpen" @logout="doLogOut" />
  </div>
</template>

<style lang="scss">
.right-menu {
  .right-menu-item {
    display: inline-block;
    padding: 0 8px;
    height: 100%;
    font-size: 18px;
    color: #5a5e66;
    vertical-align: text-bottom;

    &.hover-effect {
      cursor: pointer;
      transition: background 0.3s;

      &:hover {
        background: rgba(0, 0, 0, 0.025);
      }
    }
  }

  .avatar-container {
    margin-right: 30px;

    .avatar-wrapper {
      display: flex;
      align-items: center;
      position: relative;

      .user-avatar {
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 10px;
      }

      .el-icon-caret-bottom {
        cursor: pointer;
        position: absolute;
        right: -20px;
        top: 25px;
        font-size: 12px;
      }
    }
  }
}
</style>
