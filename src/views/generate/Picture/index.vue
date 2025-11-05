<script setup lang="ts">
import {ref,onMounted} from "vue";
// 获取封装请求方法
import {get} from '@/utils/methods'
import ImgSuffix  from "./ImgSuffix";
import { defineEmits } from 'vue';
import ImageTypeData from "@/views/generate/imageType/ImageTypeData";
const emit = defineEmits(['send-img-type-Suffix']);

const isChage = ref<number>(0);
const onSwitch = (index: number,item:string) => {
      isChage.value = index
  emit('send-img-type-Suffix',item)
}
// 后端返回图片类型
const getImgType = ()=>{

}
onMounted(() => {
  // 默认第一个
  emit('send-img-type-Suffix',ImgSuffix[0])
})

</script>

<template>
  <div class="container">
    <div class="container-title">
      <p>{{$t('Generate.PictureFormat')}}</p>
    </div>
    <div class="container-content">
      <div class="container-box" v-for="(item,index) in ImgSuffix" :key="item.id"  :class="{active:isChage === index}" @click="onSwitch(index,item)">
        <div class="container-box-span">
          <span id="child">{{item.type}}</span>
        </div>
      </div>

    </div>
  </div>

</template>

<style scoped lang="less">
.container {
  display: flex;
  flex-direction: column;
  width: 682px;
  margin: auto;

  .container-title {
    p {
      font-weight: bold;
      color: var(--public--color);
    }
  }

  .active {
    border: 3px solid var(--public--background--border--color);
    border-radius: 10px;
  }

  .container-content {
    width: 50%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    .container-box {
      width: 129px;
      height: 90px;
      overflow: hidden;
      background: #282E38;
      margin-top: 20px;
      border-radius: 10px;
      display: flex;
      .container-box-span {
        width: 70%;
        height: 20px;
        background: #000;
        font-size: 12px;
        padding: 3px;
        margin: auto;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        #child {

          color: var(--public--color);
        }
      }
    }
  }
}

</style>