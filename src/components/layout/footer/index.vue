<script setup lang="ts">
import {onBeforeRouteLeave} from "vue-router";
import {onActivated, ref} from "vue";
import axios from "axios";
const scrollAreaRef = ref(null);
onBeforeRouteLeave((to, from, next) => {
  //在路由跳转之前，对当前浏览位置进行保存
  scrollAreaRef.value  = window.scrollY
  console.log(scrollAreaRef.value)
  next()
})
const wenName = ref('');
const wenNameAPI = async () => {
  try {
    const response = await axios.post('https://ad.fonr.ai/api/index/wenName', {
      // type: 'contact'
    })
    wenName.value = response.data.data
  } catch (error) {
    console.error('请求失败:', error)
  }
}
wenNameAPI();

onActivated(()=>{
  window.scrollTo(0, scrollAreaRef.value)
})
</script>

<template>
  <div class="footer"  ref="scrollAreaRef">
        <div class="footer-title">
          <p>©2024 {{wenName}} All Rights Reserved.</p>
        </div>
        <div class="footer-links">
          <ul>
            <li>
              <router-link to="/AboutUs">{{ $t('FooterList.footerNav.title1')}}</router-link>
            </li>
             <li>
               <router-link to="/Privacy">{{ $t('FooterList.footerNav.title2')}}</router-link>
            </li>
             <li>
               <router-link to="/Refund">{{ $t('FooterList.footerNav.title3')}}</router-link>
            </li>
            <li>
              <router-link to="/Service">{{ $t('FooterList.footerNav.title4')}}</router-link>
            </li>
              <li>
                <router-link to="/Contact">{{ $t('FooterList.footerNav.title5')}}</router-link>
            </li>
          </ul>
        </div>
  </div>
</template>

<style scoped lang="less">
.footer{
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  .footer-links{
    ul{
      display: flex;
      li{
        margin: 0 10px;
      }
    }
  }
}
</style>