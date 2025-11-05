<script setup lang="ts">
import {defineAsyncComponent, reactive, onMounted, ref} from "vue";
import {ElMessage} from 'element-plus'
import {useRouter} from "vue-router";
import axios from "axios";

const router = useRouter()
const timeImg = ref()
// 左边组件
const Selection = defineAsyncComponent(() => import('./selection/index.vue'))
const ImageType = defineAsyncComponent(() => import('@/views/WenshengVideo/VideoType/index.vue'))
const Picture = defineAsyncComponent(() => import('./Picture/index.vue'))
// 右边组件
const GenerateImages = defineAsyncComponent(() => import('@/views/WenshengVideo/GenerateVideo/index.vue'))
const state = reactive({
  keyWord: '',// 用户输入的图片关于内容
  receivedData: '',// 用户选择的图片风格
  imgTypeData: '',// 用户选择的图片类型
  imgTypeSuffix: '',// 用户选择的图片后缀
  imgUrl: ''// 存储后端返回的url
})
const homePage = () => {
  router.push('/')
}
// 点击生成图片
const onGeerateImages = async () => {
  if (state.keyWord === '') {
    ElMessage.error('Oops, this is a error message.')
    return
  }
  if (!button.value) return false;
  button.value = false

  await getImages()
}

// 后端返回图片
const loadingStatus = ref(false)
const getImages = async () => {
  // loadingStatus.value = true
  // const generationId = 'f58ee94a36ec3b7923caa1ef32670d78c5838825c87030bd4ff29b2369d8fdf6'
  // await executeRequest(generationId)
  // return false;

  loadingStatus.value = true
  const prompt = `The theme of the content is ${state.keyWord}, and the style is ${state.receivedData.text} and ${state.imgTypeData.text}`

  const response = await axios.post('https://ad.fonr.ai/api/chat/generateVideo', {//generateVideo generateVideoRow
    prompt: prompt,
    // format: state.imgTypeSuffix.type.toLowerCase(),
    format: 'png',
  })


  if (response.data.code && response.data.code == 1) {
    const generationId = response.data.data.id
    await executeRequest(generationId)
  } else {
    //暂时没有后端 模拟假的
    state.imgUrl = 'https://www.yikaow.com/upload/images/2020/6/201570391.jpg'
    loadingStatus.value = false
  }

}

// 查詢视频
const executeRequest = async (generationId) => {
  const response2 = await axios.post('https://ad.fonr.ai/api/chat/generateVideoRow', {
    generationId: generationId,
  })
  if (response2.data.data.httpCode == 200) {
    state.imgUrl = response2.data.data.videoUrl.replace(/\\/g, '')
    setTimeout(() => {
      loadingStatus.value = false
      button.value = true
    }, 3000);

    await timeImg.value.timeImgLayze()
  } else if (response2.data.data.httpCode == 202) {
    // 处理 202 的逻辑
    executeRequest(generationId)
  }
}

const handleDataFromChild = (data) => {
  state.receivedData = data
};
const handleDataImgType = (data) => {
  state.imgTypeData = data
};
const handleDataPicture = (data) => {
  state.imgTypeSuffix = data
}
onMounted(() => {

})
const button = ref(true)
</script>

<template>
  <div class="container">
    <div class="container-left">
      <div class="container-left-header">
        <span @click="homePage">{{ $t('WenshengVideo.HomePage.title') }}</span>
      </div>
      <div class="container-left-content">
        <div class="container-left-item-svg">
          <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32"
               width="24" height="24" style="" filter="none">
            <g>
              <path
                  d="M1.333 29.333c0-5.891 4.776-10.667 10.667-10.667s10.667 4.776 10.667 10.667v0h-2.667c0-4.418-3.582-8-8-8s-8 3.582-8 8v0h-2.667zM12 17.333c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zM12 14.667c2.947 0 5.333-2.387 5.333-5.333s-2.387-5.333-5.333-5.333-5.333 2.387-5.333 5.333 2.387 5.333 5.333 5.333zM28.731 1.045c1.221 2.408 1.936 5.251 1.936 8.26 0 0.010 0 0.020-0 0.029v-0.002c0 2.977-0.697 5.792-1.936 8.288l-2.193-1.595c0.924-1.957 1.463-4.25 1.463-6.67 0-0.008 0-0.016-0-0.024v0.001c0-2.389-0.524-4.657-1.463-6.693l2.193-1.595zM24.328 4.245c0.636 1.499 1.005 3.242 1.005 5.071 0 0.006 0 0.012 0 0.018v-0.001c0 0.005 0 0.011 0 0.017 0 1.829-0.37 3.572-1.038 5.159l0.033-0.087-2.236-1.627c0.364-1.029 0.575-2.216 0.575-3.452 0-0.003 0-0.007 0-0.010v0.001c0-0.004 0-0.009 0-0.014 0-1.234-0.21-2.42-0.596-3.522l0.023 0.075 2.235-1.627z"
                  fill="rgba(0,202,224,1)"></path>
            </g>
          </svg>
        </div>
        <div class="container-left-item-text">
          <p>{{ $t('WenshengVideo.Fun.title') }}</p>
          <p>{{ $t('WenshengVideo.Fun.text') }}</p>
        </div>
      </div>
      <div class="container-left-item-sr">
        <p>{{ $t('WenshengVideo.Describe') }}</p>
        <div class="container-left-item-input">
          <input v-model="state.keyWord" type="text" :placeholder="$t('WenshengVideo.DescribeText')">
        </div>
      </div>
      <Selection @send-data="handleDataFromChild"/>
      <ImageType @send-img-type="handleDataImgType"/>
      <Picture @send-img-type-Suffix="handleDataPicture"/>
      <div class="container-left-header">
        <span @click="onGeerateImages" :class="button?'':'icon-no'">{{ $t('WenshengVideo.GenerateVideo') }}</span>
      </div>
    </div>
    <div class="container-right">
      <GenerateImages :imgUrl="state.imgUrl" :loadingStatus="loadingStatus" ref="timeImg"/>
    </div>
  </div>
</template>

<style scoped lang="less">
.icon-no{
  background: #ccc !important;
  &:hover {
    cursor: not-allowed !important;
    pointer-events: none !important;
  }
}
.container {
  display: flex;
  justify-content: space-between;

  .container-left {
    width: 776px;
    height: 100%;
    background: #1E2129;
    display: flex;
    flex-direction: column;

    .container-left-header {
      display: flex;
      justify-content: center;
      margin-top: 20px;
      padding-bottom: 20px;

      span {
        display: block;
        width: 682px;
        height: 40px;
        background: var(--public--background--botton--main--color);
        color: var(--public--background--color);
        font-weight: bold;
        text-align: center;
        line-height: 40px;
        border-radius: 10px;

        &:hover {
          cursor: pointer;
        }
      }
    }

    .container-left-content {
      width: 682px;
      height: 100px;
      background: #282E38;
      margin: 0 auto;
      border-radius: 10px;
      display: flex;
      align-items: center;

      .container-left-item-svg {
        padding: 5px;
      }

      .container-left-item-text {
        padding: 5px;

        p:nth-child(1) {
          font-size: 18px;
          font-weight: bold;
          color: var(--public--color);
        }

        p:nth-child(2) {
          color: var(--public--color);
          font-size: 16px;
        }
      }
    }

    .container-left-item-sr {
      width: 682px;
      display: flex;
      justify-content: center;
      flex-direction: column;
      margin: 20px auto;

      p {
        color: var(--public--color);
        font-weight: bold;
        padding-bottom: 20px;
      }

      .container-left-item-input {
        width: 100%;
        background: #282E38;
        border-radius: 10px;

        input {
          width: 90%;
          height: 80px;
          background: #282E38;
          border: none;
          outline: none;
          border-radius: 10px;
          color: var(--public--color);
          text-indent: 10px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }

        input::placeholder {
          color: var(--public--color);
          font-weight: bold;
        }

      }

    }
  }
}
</style>