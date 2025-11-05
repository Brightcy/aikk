<script setup lang="ts">
import {ref, reactive, defineAsyncComponent, watch, getCurrentInstance} from 'vue'
import {useI18n} from "vue-i18n";

const {t, locale} = useI18n();

//导入AI聊天组件
const Chat = defineAsyncComponent(() => import('./chat/index.vue'))
//导入热门话题
const HotQuestionsData = reactive([
  {
    id: 1,
    text: "Who would you like to chat with today?",
    title: "Celebrity",
  }, {
    id: 2,
    text: "I’m your trusted companion now. Feel free to share anything.",
    title: "Companion",
  }, {
    id: 3,
    text: "Which game character would you like to talkto?",
    title: "Game",
  }, {
    id: 4,
    text: "Looking for a tutor? Tell me what you want tolearn.",
    title: "Study",
  }, {
    id: 5,
    text: "Which movie or show are you curious about?",
    title: "Movie & TV",
  }, {
    id: 6,
    text: "What would you like to chat about in anime?",
    title: "Anime",
  },{
    id: 7 ,
    text: "Want to listen to music, hear a story, get afortune reading, or talk about starti g abusiness? I’m here for you!",
    title: "Work & Life",
  }
  ])

const show = ref<boolean>(true)
const keyWord = ref<string>('')
const keyWordText = ref<string>('')
const reply = ref<string>('')
const onMessage = () => {
  if (keyWord.value !='' && button) {
    show.value = false
    button.value = false
    keyWordText.value = keyWord.value
    keyWord.value = ''
  }
}
// 点击热门问题
const onHotQuestion = (item,aiTest) => {
  keyWord.value = item
  if (keyWord.value != '') {
    show.value = false
    button.value =false
    keyWordText.value = keyWord.value
    keyWord.value = ''
    reply.value = aiTest
  }
}

const button = ref(true)

</script>

<template>
  <div class="ai-chatm">
    <div class="ai-chatm-box" v-if="show">
      <div class="ai-chatm-box-content">
        <div class="ai-chatm-box__header">
          <div>
            <img src="@/assets/images/ai.png" alt="" srcset="">
          </div>
          <div class="ai-chatm-info">
            <p>{{ $t('AichatM.title') }}</p>
          </div>
        </div>
        <div class="ai-chatm-message">
          <div class="ai-chatm-message-title">
<!--            <p>{{ $t('AichatM.HotQuestions') }}</p>-->
            <img src="@/assets/images/icon1.png" style=" margin-left: 40px;">
            <img src="@/assets/images/icon2.png" style=" margin-left: 65px;">
            <img src="@/assets/images/icon3.png" style=" margin-left: 50px;">
            <img src="@/assets/images/icon4.png" style=" margin-left: 40px;">
            <img src="@/assets/images/icon5.png" style=" margin-left: 60px;">
            <img src="@/assets/images/icon6.png" style=" margin-left: 56px;">
            <img src="@/assets/images/icon7.png" style=" margin-left: 60px;">
          </div>
          <div class="ai-chatm-message-but">
            <div v-for="item in HotQuestionsData" :key="item.id">
              <el-button color="#404145" @click="onHotQuestion(item.title,item.text)" type="primary">{{ item.title }}</el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Chat :message="keyWord" :keyWordText="keyWordText" :reply="reply" @update:button="button = $event" v-if="!show"/>
    <div>
      <div class="ai-chatm-footer">
        <input type="text" v-model="keyWord" :placeholder="$t('AichatM.Placeholder')"  @keyup.enter="onMessage">
        <div @click="onMessage">
          <svg class="icon" :class="button?'':'icon-no'" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
               viewBox="0 0 32 32" width="45" height="45" style="" filter="none">
            <g>
              <path
                  d="M24.556 16.873l-12.445 9.956c-0.383 0.307-0.943 0.244-1.249-0.139-0.121-0.151-0.195-0.344-0.195-0.555 0 0 0 0 0 0v0-19.913c0-0.491 0.398-0.889 0.889-0.889 0 0 0 0 0 0 0.211 0 0.405 0.073 0.557 0.196l-0.002-0.001 12.445 9.956c0.383 0.307 0.445 0.866 0.139 1.249-0.042 0.052-0.087 0.097-0.137 0.137l-0.002 0.001z"
                  :fill="button?'rgba(16,16,16,1)':'rgb(151,151,151)'"></path>
            </g>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.ai-chatm {
  width: 100%;
  height: calc(100vh - 220px);
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  margin-bottom: 40px;

  .ai-chatm-box {
    .ai-chatm-box-content {
      //width: 1200px;
      //height: 200px;
      border-radius: 10px;
      padding: 10px;
      background: var(--public-background--main--color);
      display: flex;
      justify-content: center;
      flex-direction: column;
      margin: auto;

      .ai-chatm-box__header {
        display: flex;
        align-items: center;

        .ai-chatm-info {
          margin-left: 20px;

          p {
            color: var(--public--color);
            font-weight: bold;
            font-size: 20px;
          }
        }
      }

      .ai-chatm-message {
        .ai-chatm-message-title {
          p {
            color: var(--public--color);
            font-weight: bold;
            font-size: 18px;
            margin-left: 10px;
          }
          img{
            width: 40px;
            height: 40px;

          }
        }

        .ai-chatm-message-but {
          display: flex;
          //justify-content: space-evenly;
          margin-top: 10px;
          flex-flow: wrap;        //换行
          >div{
            margin-top: 10px;
            margin-left: 10px;
          }
        }
      }
    }
  }

  .ai-chatm-footer {
    //width: 1200px;
    height: 50px;
    background: var(--public--color);
    margin: auto;
    border-radius: 30px;
    display: flex;
    justify-content: space-between;

    input {
      margin-left: 30px;
      border: none;
      outline: none;
      width: 100%;
    }

    .icon {
      margin: 3px;

      &:hover {
        cursor: pointer;
      }
    }
    .icon-no{
      &:hover {
        cursor: not-allowed !important;
        pointer-events: none !important;
      }
    }
  }
}
</style>