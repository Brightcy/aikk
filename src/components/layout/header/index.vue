<script setup lang="ts">
import {useRouter} from "vue-router";
import RechargeModule from '../../RechargeModule/index.vue'
import { useLangStore } from '@/store/modules/lang'
import {ref, getCurrentInstance, defineAsyncComponent} from "vue";
import axios from "axios";
import {ElMessage} from "element-plus";
const router = useRouter();
const RechargeModuleDialog = ref()
const store = useLangStore()
const { proxy } = getCurrentInstance() as any
const Aside = defineAsyncComponent(() => import('.././aside/index.vue'));

const msg = ref('Русский язык')
const onLogin = ()=>{
  router.push("/login");
}
const onRecharge = ()=>{
  RechargeModuleDialog.value.openDialog()
}
const handleCommand =(value)=>{
  if (store.language === value) return
  if (value === 'zhCn'){
    msg.value = '繁體中文'
  }
  if (value === 'en'){
    msg.value = 'English'
  }
  if (value === 'korean'){
    msg.value = '한국어'
  }
  if (value === 'japanese'){
    msg.value = '日本語'
  }
  if (value === 'ru'){
    msg.value = 'Русский язык'
  }
  proxy.$i18n.locale = value
  store.changeLang(value)
}


const username = localStorage.getItem('username');

const logout = async ()=>{
  try {
    const response = await axios.post('https://ad.fonr.ai/api/user/logout', {},{
      headers: {
        token: localStorage.getItem('token') // 假设 token 存在 localStorage
      }
    })
    if (response.data.code == 0){
      localStorage.removeItem('username')
      localStorage.removeItem('token')
    }else {
      localStorage.removeItem('username')
      localStorage.removeItem('token')
      ElMessage({
        message: 'logout succeeded.',
        type: 'success',
      })
      setTimeout(() => {
        window.location.reload();
      }, 1500)
    }

  } catch (error) {
    console.error('请求失败:', error)
    localStorage.removeItem('username')
    localStorage.removeItem('token')
    setTimeout(() => {
      window.location.reload();
    }, 1500)
  }
}
</script>

<template>
  <div class="header flex flex-j-sb">
<!--    <el-aside>-->
      <Aside/>
<!--    </el-aside>-->
      <div class="header-item">
        <div class="header-item-arrow">
          <el-button color="#41FFEC" icon="Goods" type="primary" @click="onRecharge">{{$t('HeaderList.title')}}</el-button>
        </div>
        <div class="header-item-arrow">
          <el-dropdown @command="handleCommand">
            <el-button   color="#41FFEC"  type="primary">
              {{msg}}<el-icon class="el-icon--right"><arrow-down /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="ru">Русский язык</el-dropdown-item>
                <el-dropdown-item command="en">English</el-dropdown-item>
                <el-dropdown-item command="zhCn">繁體中文</el-dropdown-item>
                <el-dropdown-item command="korean">한국어</el-dropdown-item>
                <el-dropdown-item command="japanese">日本語</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
        <div class="header-item-arrow">
          <el-button color="#41FFEC" type="primary" @click="onLogin"  v-show="!username">{{$t('Login.title')}}</el-button>
          <div class="home-login-box" v-show="username">
            <span class="user">{{username}}</span>
              <a class="logout" @click="logout">登出</a>
          </div>
        </div>
      </div>
  </div>
  <RechargeModule ref="RechargeModuleDialog"/>
</template>

<style scoped lang="less">
.home-login-box {
  min-width: 100px;
  .user {
    color: #fff;
  }
  .logout{
    color: #0072ff;
    font-size: 14px;
    margin-left: 8px;
    cursor: pointer;

  }
}
.header {
  width: 100%;
  .header-item{
    display: flex;
    height: 60px;
    justify-content: flex-end;
    align-items: center;
    .header-item-arrow{
      margin-right: 20px;
    }
  }
}
</style>