<script setup lang="ts">
import {ref,onMounted} from "vue";
// 模拟数据
import ImageTypeData from "./ImageTypeData";
import { defineEmits } from 'vue';
const emit = defineEmits(['send-img-type']);
// 获取封装请求方法
import {get} from '@/utils/methods'
const isChage = ref<number>(0)
const onSwitch = (index:number,item:string)=>{
  isChage.value = index
  emit('send-img-type',item)
}
// 根据后端接口返回图片类型数据
const getTypeData = ()=>{
    // get().then(data=>{
    //
    // })
}
onMounted(() => {
  // 默认第一个
  emit('send-img-type',ImageTypeData[0])
})
</script>

<template>
  <div class="container">
    <div class="container-title">
      <p>{{$t('WenshengVideo.ImageType')}}</p>
    </div>
    <div class="container-content">
      <div class="container-box" v-for="(item,index) in ImageTypeData" :key="item.id" :class="{active:isChage === index}" @click="onSwitch(index,item)">
        <img :src="item.url" alt="" srcset="">
        <div class="container-box-span">
          <span id="child">{{item.text}}</span>
        </div>
      </div>

    </div>
  </div>

</template>

<style scoped lang="less">
.container{
  display: flex;
  flex-direction: column;
  width: 682px;
  margin: 20px auto;

  .container-title{
    p{
      font-weight: bold;
      color: var(--public--color);
    }
  }
  .active{
    border: 3px solid var(--public--background--border--color);
    border-radius: 10px;
  }
  .container-content {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    .container-box {
      width: 129px;
      height: 90px;
      overflow: hidden;
      position: relative;
      margin-top: 20px;
      img {
        width: 100%;
        height: 100%;
        border-radius: 10px;
      }

      .container-box-span {
        width: 100%;
        height: 20px;
        position: absolute;
        bottom: 10px;

        background: rgba(81, 81, 81, 0.5);
        border-radius: 10px;
        font-size: 14px;
        text-align: center;

        #child {
          opacity: 1;
          color: var(--public--color);

        }
      }
    }
  }
}

</style>