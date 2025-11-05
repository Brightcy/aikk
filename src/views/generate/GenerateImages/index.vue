<script setup lang="ts">
import {ref,onMounted,defineProps,defineExpose} from "vue";
const loading  = ref(false);
const show = ref(true);
// 父组件传来的URL地址
const props = defineProps({
  imgUrl:String,
  loadingStatus: Boolean,
})

// 图片加载处理  实际情况根据后端返回数据的时间
const timeImgLayze = ()=>{
  loading.value = true
  show.value = false
  let timer =  setTimeout(() => {
    loading.value = props.loadingStatus
      clearTimeout(timer)
    },3000)
}

// 下载图片
const downloadFile = (url, downloadName = '') => {

};


onMounted(()=>{

})
// 暴露 函数
defineExpose({
  timeImgLayze
})


</script>

<template>
<div class="GenerateImages" v-loading="loadingStatus" element-loading-background="rgba(122, 122, 122, 0.8)" element-loading-text="Loading..." >
  <div class="GenerateImages-r-header">
    <span>{{$t('Generate.Download')}}</span>
  </div>
  <div class="GenerateImages-r-my-img" v-if="!show">
    <img class="img1" :src="props.imgUrl" alt="" srcset="">
  </div>
  <div class="GenerateImages-r-content" v-if="show && !loadingStatus">
    <el-empty description="no data" />
  </div>
</div>
</template>

<style scoped lang="less">
.GenerateImages{
  width: 1000px;
  height: 100vh;
  background: #1E2129;
  display: flex;
  flex-direction: column;
  .GenerateImages-r-header{
    display: flex;
    justify-content: center;
    margin-top: 20px;
    padding-bottom: 20px;
    span{

      width: 682px;
      height: 40px;
      background: var(--public--background--botton--main--color);
      color: var(--public--background--color);
      font-weight: bold;
      text-align: center;
      line-height: 40px;
      border-radius: 10px;
      display: flex;
      justify-content: center;
      align-items: center;
      &:hover{
          cursor: pointer;
      }
    }
  }
  .GenerateImages-r-my-img{
    display: flex;
    justify-content: center;
    .img1{
      width: 50%;
      height: auto;
    }
  }
  .GenerateImages-r-content{
    margin-top: 20px;
  }

}

</style>