<template>
  <el-dialog
    :align-center="true"
    :title="type === 'view' ? '查看' : '配置权限'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <template v-if="type === 'view'">
      <el-form ref="formRef" :model="form" label-width="80px" :disabled="true">
        <el-form-item label="用户昵称" prop="nickname">
          <Input v-model="form.nickname" placeholder="请输入用户昵称" />
        </el-form-item>

        <el-form-item label="手机号码" prop="mobile">
          <Input v-model="form.mobile" placeholder="请输入手机号码" maxlength="11" />
        </el-form-item>

        <el-form-item label="用户余额" prop="usablePrice">
          <Input
            v-model="form.usablePrice"
            placeholder="请输入用户余额"
            @input="
              numberFn({
                data: form,
                name: `usablePrice`
              })
            "
          />
        </el-form-item>

        <el-form-item label="用户类型" prop="userType">
          <el-radio-group v-model="form.userType">
            <el-radio
              v-for="dict in coffeeUserTypeOptions.filter((item) => item.value !== '')"
              :key="dict.value"
              :value="dict.value"
              >{{ dict.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>

        <el-form-item label="openid" prop="coffeeMiniOpenid">
          <Input v-model="form.coffeeMiniOpenid" placeholder="请输入openid" />
        </el-form-item>

        <el-form-item label="unionid" prop="unionid">
          <Input v-model="form.unionid" placeholder="请输入unionid" />
        </el-form-item>

        <el-form-item label="用户生日" prop="birthday">
          <Input v-model="form.birthday" placeholder="请输入用户生日" />
        </el-form-item>

        <el-form-item label="用户备注" prop="userRemark">
          <Input v-model="form.userRemark" placeholder="请输入用户备注" />
        </el-form-item>

        <el-form-item label="创建时间" prop="usablePrice">
          {{ form.createTime || '-' }}
        </el-form-item>
      </el-form>
    </template>

    <template v-else>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="用户昵称" prop="nickname">
          <Input v-model="form.nickname" placeholder="请输入用户昵称" :disabled="true" />
        </el-form-item>
        <el-form-item label="手机号码" prop="mobile">
          <Input
            v-model="form.mobile"
            placeholder="请输入手机号码"
            maxlength="11"
            :disabled="true"
          />
        </el-form-item>
        <el-form-item label="用户类型" prop="userType" class="input-required">
          <el-radio-group v-model="form.userType">
            <el-radio
              v-for="dict in coffeeUserTypeOptions.filter((item) => item.value !== '')"
              :key="dict.value"
              :value="dict.value"
              >{{ dict.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
        <el-form-item
          v-if="form.userType !== 0"
          label="选择门店"
          prop="storeIdList"
          class="input-required"
        >
          <el-select v-model="form.storeIdList" multiple placeholder="请选择" style="width: 100%">
            <el-option
              v-for="item in storeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </template>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { onBeforeMount, onMounted, ref } from 'vue'
import { updateCoffeeUserTypeAndStoreAuth, coffeeUserTypeOptions } from '@/apis/coffeemini/user'
import { queryAllCoffeeStoreList } from '@/apis/coffeemini/store'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({})
const formRef = ref()
let form = ref(props.data)

const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const storeOptions = ref([])
const getStoreData = () => {
  queryAllCoffeeStoreList({
    pageNum: 1,
    pageSize: 100
  }).then((response) => {
    storeOptions.value = response.data.storeList.map((item) => ({
      label: item.storeName,
      value: item.storeId
    }))
  })
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      const { storeIdList, userType, coffeeUserId } = form.value

      updateCoffeeUserTypeAndStoreAuth({
        storeIdList,
        userType,
        coffeeUserId
      }).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('配置成功')
          emit('onRefresh')
        }
      })
    }
  })
}
onBeforeMount(() => {
  getStoreData()
})
</script>
