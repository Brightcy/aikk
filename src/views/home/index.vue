<script setup lang="ts">
import {defineAsyncComponent, onActivated,ref,} from "vue";
// 导入图片案例数据
import WaterfallData from './WaterfallData'
import {onBeforeRouteLeave, useRouter} from 'vue-router'
const Waterfall = defineAsyncComponent(()=> import('@/components/waterfall/index.vue'))
const router = useRouter()

const onGrnerate = ()=>{
  router.push('/generate')
}
const onMusci = ()=>{
  router.push('/WenshengMusic')
}
const onVideo = ()=>{
  router.push('/WenshengVideo')
}


</script>
<template>
  <div class="container"  >
    <div class="container-banner">
      <video src="@/assets/banner-Ddehh3q9.mov" autoplay loop  muted ></video>
      <div class="container-title">
        <p>{{$t('MainModules.BannerTitle')}}</p>
      </div>
    </div>
    <div class="container-main">
      <div class="container-main-item">
        <p>{{ $t('MainModules.modules1.title') }}</p>
        <p>
          {{ $t('MainModules.modules1.text') }}
        </p>
        <el-button color="#404145" type="primary" @click="onGrnerate">{{ $t('MainModules.modules1.msg')}}</el-button>
      </div>
      <div class="container-main-item">
        <p>{{ $t('MainModules.modules2.title') }}</p>
        <p>
          {{ $t('MainModules.modules2.text') }}
        </p>
        <el-button color="#404145" type="primary" @click="onMusci">{{ $t('MainModules.modules2.msg')}}</el-button>
      </div>
      <div class="container-main-item">
        <p>{{ $t('MainModules.modules3.title') }}</p>
        <p>
          {{ $t('MainModules.modules3.text') }}
        </p>
        <el-button color="#404145" type="primary" @click="onVideo">{{ $t('MainModules.modules3.msg')}}</el-button>
      </div>
<!--      <div class="container-main-item">-->
<!--        <p>{{ $t('MainModules.modules4.title') }}</p>-->
<!--        <p>-->
<!--          {{ $t('MainModules.modules4.text') }}-->
<!--        </p>-->
<!--        <el-button color="#404145" type="primary" @click="onGrnerate">{{ $t('MainModules.modules4.msg')}}</el-button>-->
<!--      </div>-->

    </div>
    <div class="container-main-title">
      <p>{{ $t('Popular.title') }}</p>
    </div>
    <Waterfall :WaterfallData="WaterfallData"/>
  </div>
</template>

<style scoped lang="less">
.container {
  width: 100%;
  height: 100%;
  .container-banner{
    width: 100%;
    height: 300px;
    position: relative;
    video{
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 12px;
    }
    .container-title{
      width: 100%;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
      p{
        display: inline-block;
        font-size: 40px;
        font-weight: bold;
      }
    }
  }
  .container-main {
    display: flex;
    margin-top: 20px;
    .container-main-item {
      width: 100%;
      height: 100%;
      border-radius: 10px;
      padding: 10px;
      margin: 5px;
      border: 2px solid var(--public--background--border--color);

      p {
        color: white;

      }

      p:nth-child(1) {
        font-weight: bold;

      }

      p:nth-child(2) {
        font-size: 14px;
        line-height: 30px;
      }
      .el-button{
        margin-top: 10px;
      }
    }

  }
  .container-main-title{
    margin-top: 20px;
    p{
      font-size: 18px;
      font-weight: bold;
      color: var(--public--color);
    }
  }

}

</style>