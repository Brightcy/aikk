<script setup lang="ts">
import {ref,onMounted,watch} from 'vue'
import {useRouter} from "vue-router";
import {getCahe,setCahe} from "@/utils/LocalCache";

const router = useRouter();
const isChange = ref(getCahe('isChange') || 0);
const HomePage = () => {
  isChange.value = 0
  setCahe('isChange',isChange.value)
  window.location.href="/"
  // router.push("/");
}
const AiPOChatPage = () => {
    isChange.value = 1
    setCahe('isChange',isChange.value)
    router.push('/aichatm');
}
watch(isChange, (newValue) => {
    setCahe('isChange',newValue)
});
onMounted(()=>{
})
</script>

<template>
  <div class="meni flex">
        <div class="menu-item-logo">
          <a href="/home"><img src="@/assets/images/logo.png" alt="" srcset=""></a>
        </div>
<!--    <div class=" flex flex-col flex-j-c" style="height: 80%">-->
<!--      <div class="menu-item" :class="{active:isChange === 0}" @click="HomePage">-->
<!--        <svg   class="icon" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" width="24" height="24" style="" filter="none">-->
<!--          <g>-->
<!--            <path d="M3.556 14.222c-0.32-0.373-0.276-0.934 0.096-1.253l11.191-9.592c0.666-0.571 1.648-0.571 2.314 0l11.191 9.592c0.373 0.319 0.416 0.881 0.096 1.253s-0.881 0.416-1.253 0.096l-11.191-9.592-11.191 9.592c-0.373 0.319-0.934 0.276-1.253-0.096z" fill="rgba(255,255,255,1)"></path><path d="M14.206 26.667c0 0.982-0.797 1.778-1.781 1.778h-5.31c-0.984 0-1.781-0.796-1.781-1.778v-15.111h1.781v15.111l5.31 0-0.001-5.333c-0-0.982 0.797-1.778 1.781-1.778l3.57 0c0.984 0 1.781 0.796 1.781 1.778v5.333h5.33v-14.597h1.781v14.597c0 0.982-0.797 1.778-1.781 1.778h-5.33c-0.984 0-1.781-0.796-1.781-1.778v-5.333l-3.57-0 0.001 5.334z" fill="rgba(255,255,255,1)"></path>-->
<!--          </g>-->
<!--        </svg>-->
<!--        <p>{{$t('NavList.FirstNavigation')}}</p>-->
<!--      </div>-->
      <div class="menu-item" :class="{active:isChange === 1}" @click="AiPOChatPage">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 48 48" width="24" height="24" style="" filter="none">
          <g>
            <rect width="48" height="48" fill="rgba(255,255,255,1)" fill-opacity="0.01" stroke="none"></rect><rect x="9" y="18" width="30" height="24" rx="2" fill="none" stroke="rgba(255,255,255,1)" stroke-width="4"></rect><circle cx="17" cy="26" r="2" fill="rgba(255,255,255,1)" stroke="none"></circle><circle cx="31" cy="26" r="2" fill="rgba(255,255,255,1)" stroke="none"></circle><path d="M20 32C18.8954 32 18 32.8954 18 34C18 35.1046 18.8954 36 20 36V32ZM28 36C29.1046 36 30 35.1046 30 34C30 32.8954 29.1046 32 28 32V36ZM20 36H28V32H20V36Z" fill="rgba(255,255,255,1)" stroke="none"></path><path d="M24 10V18" stroke="rgba(255,255,255,1)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"></path><path d="M4 26V34" stroke="rgba(255,255,255,1)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"></path><path d="M44 26V34" stroke="rgba(255,255,255,1)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"></path><circle cx="24" cy="8" r="2" stroke="rgba(255,255,255,1)" stroke-width="4" fill="none"></circle>
          </g>
        </svg>
        <p>{{$t('NavList.SecondNavigation')}}</p>
      </div>
<!--    </div>-->

  </div>

</template>

<style scoped lang="less">
.meni{
  //width: 100%;
  height: 100%;
  //.menu-item-logo{
  //  width: 100%;
  //  height: 49px;
  //  display: flex;
  //  align-items: center;
  //  justify-content: center;
  //  img{
  //    height: 120px;
  //    width: auto;
  //    margin-top: 30px;
  //  }
  //}
  .menu-item-logo{

    width: 100%;
    height: 49px;
    display: flex;
    align-items: center;
    justify-content: center;
    img{
      height: 120px;
      width: auto;
      margin-top: 30px;
      //margin-top: 30px;
      //margin-right: 30px;
      //margin-left: 30px;
    }
  }
  .menu-item{
    width: 100%;
    height: 40px;
    display: flex;
    align-items: center;

    border-radius: 10px;
    margin-top: 20px;
    .el-icon{
      color: var(--public--color);
      font-size: 25px;

    }
    p{
      color: var(--public--color);
      font-weight: bold;
      margin: 0 20px;

    }
    .icon{
      margin-left: 30px;
    }
  }
  .menu-item:hover{
    cursor: pointer;
  }
  .active{
    background: var(--public--background--botton--secondary--color);
  }
}

</style>