<script setup lang="ts">
import {useRouter} from "vue-router";
// import RefundData from "./RefundData";
const router = useRouter();
const onPage = ()=>{
  router.go(-1)
}
//动态加载内容
import axios from 'axios'
import {ref} from "vue";
const RefundData =ref([]);
const basicAPI = async () => {
  try {
    const response = await axios.post('https://ad.fonr.ai/api/index/basic', {
      type: 'refund'
    })
    RefundData.value = response.data.data
  } catch (error) {
    console.error('请求失败:', error)
  }
}
basicAPI();
</script>

<template>
  <div class="about-us-container">
    <div class="about-us-container-box" v-for="item in RefundData" :key="item.id">
      <div class="about-us-container-box-title">
        <p>{{item.title}}</p>
        <p>{{item.text}}}</p>
      </div>
      <div class="about-us-container-box-info" v-for="item in item.children" :key="item.id">
        <div class="about-us-container-box-info-content">
          <p>{{item.title}}</p>
          <p >{{item.text}}

          </p>
          <p v-for="item in item.children" >{{item.text}}

          </p>
        </div>
      </div>
      <div class="about-us-container-box-footer">

          <el-button icon="ArrowLeft" type="primary"  @click="onPage">HomePage</el-button>

      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.about-us-container {
  width: 100%;
  height: 100%;
  background-color:var(--public--background--color);
  .about-us-container-box{
    width: 1000px;
    height: 100vh;
    margin:auto;
    padding: 20px;
    background-color:var(--public-background--main--color);
    .about-us-container-box-title{
        p:nth-child(1){
          text-align: center;
          font-weight: bold;
          font-size: 30px;
        }
      p:nth-child(2){
        font-size: 16px;
        line-height: 30px;
        margin-top: 10px;
      }
    }
    .about-us-container-box-info{
      margin-top: 20px;
      .about-us-container-box-info-content{

        p:nth-child(1){
          font-weight: bold;
          font-size: 20px;

        }
        p:nth-child(2){
          font-size: 16px;
          line-height: 30px;
          margin-top: 10px;
        }
        p:nth-child(3){
          font-size: 16px;
          line-height: 30px;
          margin-top: 10px;
        }
      }
    }
    .about-us-container-box-footer{
      margin-top: 20px;
    }
  }
}

</style>