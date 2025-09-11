<template>
  <PageWrapLayout>
    <el-row>
      <el-col :span="24" :xs="24">
        <el-card class="box-card">
          <template #header>
            <div class="clearfix">
              <span>基础信息</span>
            </div>
          </template>

          <div class="basic_info_wrap">
            <ul class="basic_info_list">
              <li>
                <p><span>企业名称:</span>{{ user.supName || '-' }}</p>
              </li>
              <li>
                <p><span>联系人:</span>{{ user.supContactName || '-' }}</p>
              </li>
              <li>
                <p><span>手机号码:</span>{{ user.supContactMobile || '-' }}</p>
              </li>
              <li>
                <p><span>邮箱:</span>{{ user.supContactEmail || '-' }}</p>
              </li>
            </ul>
            <ul class="basic_info_list basic_bank_list">
              <li>
                <p><span>收款单位开户银行名称:</span>{{ user.bankName || '-' }}</p>
              </li>
              <li>
                <p><span>收款单位账号:</span>{{ user.bankNo || '-' }}</p>
              </li>
              <li>
                <p><span>收款单位名称:</span>{{ user.bankSupName || '-' }}</p>
              </li>
            </ul>
          </div>
        </el-card>
      </el-col>
      <el-col :span="24" :xs="24">
        <el-card class="box-card" style="margin-top: 20px">
          <template #header>
            <div class="clearfix">
              <span>企业资质</span>
            </div>
          </template>
          <div class="cert_info_wrap">
            <el-col :span="8" :xs="24">
              <span>营业执照/三证合一电子版</span>
              <div class="img_wrap">
                <el-image
                  style="width: 100%; height: 100%"
                  :src="user.businessLicense"
                  :preview-src-list="businessLicense"
                />
              </div>
            </el-col>
            <el-col :span="16" :xs="24">
              <span>法人身份证</span>
              <div v-for="(item, index) in legalCard" :key="index" class="img_wrap">
                <el-image
                  style="width: 100%; height: 100%"
                  :src="item"
                  :preview-src-list="legalCard"
                />
              </div>
            </el-col>
            <el-col :span="24" :xs="24">
              <span>其他资料</span>
              <div v-for="(item, index) in otherFile" :key="index" class="img_wrap">
                <el-image
                  style="width: 100%; height: 100%"
                  :src="item"
                  :preview-src-list="otherFile"
                />
              </div>
            </el-col>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </PageWrapLayout>
</template>

<script setup>
import useAuthStore from '@stores/useAuthStore'
import { computed } from 'vue'

const userStore = useAuthStore()
const user = computed(() => userStore.user || {})
const businessLicense = computed(() => userStore.user?.businessLicense?.split(','))
const legalCard = computed(() => userStore.user?.legalCard?.split(','))
const otherFile = computed(() => userStore.user?.otherFile?.split(','))
</script>
<style lang="scss" scoped>
.basic_info_wrap {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  .basic_info_list {
    width: 50%;
    li {
      p {
        font-size: 16px;
        color: #333;
        line-height: 16px;
        margin: 0 0 40px 0;
        font-weight: 500;
        span {
          display: inline-block;
          width: 100px;
        }
      }
      &:last-child {
        p {
          margin-bottom: 0;
        }
      }
    }
  }
  .basic_bank_list {
    li {
      p {
        span {
          width: 200px;
        }
      }
    }
  }
}
.cert_info_wrap {
  span {
    display: block;
    font-size: 16px;
    color: #434343;
    margin: 12px 0 32px;
  }
  .img_wrap {
    display: inline-block;
    width: 240px;
    height: 144px;
    margin-right: 60px;
    border: 1px solid #eee;
    margin-bottom: 20px;
  }
}
</style>
