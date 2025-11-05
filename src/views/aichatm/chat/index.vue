<script setup lang="ts">
import TypeIt from 'typeit'
import {ref, onMounted, defineProps,watch,nextTick} from 'vue'
import axios from "axios";

const props = defineProps({
  message: String,
  keyWordText: {type: String, default: ''},
  reply: {type: String, default: ''},

})
// 聊天数据

const text = ref(null)
// 模拟后端返回的问题答案
const question = ref(null)


// 实现打字机效果
let typeItInstance = null
const Realize = async (text2) => {
  await nextTick() // 确保 DOM 加载完成
  if (!text.value) return // 避免 `null` 绑定

  if (typeItInstance) {
    try {
      typeItInstance.destroy() // 先销毁上一个实例
    } catch (e) {
      console.warn("TypeIt destroy failed:", e)
    }
  }
  const totalTime = 3000 // 3秒打完
  const textLength = text2.length // 获取文本长度
  const speed = totalTime / textLength // 计算每个字符的时间

  typeItInstance = new TypeIt(text.value, {
    strings: text2,
    cursorChar: "<span class='cursorChar'>|<span>",
    speed:  speed,
    lifeLike: true,
    cursor: false,
    breakLines: false,
    loop: text2 === '...',
  }).go()
}

const conversation = ref([]) // 存储所有对话

onMounted(() => {
  fetchReply(props.keyWordText)
  scrollToBottom()

})

//接收新发起的内容
watch(() => props.keyWordText, (newVal, oldVal) => {
  // 这里可以调用 API 获取 AI 回复
  fetchReply(newVal)
})

const replyStatus = ref(true)
const fetchReply = async (userInput) => {
  console.log('conversation===',conversation)
  conversation.value.push({ role: 'user', content: userInput }) // 记录用户消息
  text.value.innerHTML = '' // 先清空已有内容
  Realize('...')
  //自动回复
  if (props.reply !='' && replyStatus.value === true){
    setTimeout(async () => {
      conversation.value.push({ role: 'assistant', content: props.reply}) // 记录 AI 回复
      await Realize(props.reply)
      await closeDialog()
      replyStatus.value = false;
    }, 1000);
    return false;
  }
  // 假设这里调用后端 API 获取 AI 回复
  const response = await axios.post('https://ad.fonr.ai/api/chat/deepseek', {
    message: userInput,
  })

  if (response){
    const data = response.data.data
    conversation.value.push({ role: 'assistant', content: data.message }) // 记录 AI 回复
    await Realize(data.message)
    await closeDialog()
  }
}

//窗口监听
const chatBox = ref(null) // 获取聊天窗口的 DOM

// 监听 conversation 变化，滚动到底部
const scrollToBottom = async () => {
  await nextTick() // 确保 DOM 更新后再滚动
  if (chatBox.value) {
    chatBox.value.scrollTop = chatBox.value.scrollHeight
  }
}

// 监听对话更新，滚动到底部
watch(conversation, () => {
  scrollToBottom()
}, { deep: true })

//监控按钮状态
import {defineEmits} from 'vue';
const emit = defineEmits(['update:button']);
const closeDialog = async () => {
  setTimeout(() => {
    emit('update:button', true);
  }, 1500)

};

</script>

<template>
  <div class="chat" ref="chatBox">
    <div class="chat-box">
      <div class="chat-box-content-l">
        <div class="chat-box-content-ai">
          <img src="@/assets/images/ai.png" alt="" srcset="">
        </div>
        <div class="chat-box-content-text">
          <p>{{ $t('AichatM.hello') }}</p>
        </div>
      </div>
      <div v-for="(msg,index) in conversation" :key="index">
        <div class="chat-box-content-r" v-if="msg.role === 'user'">
          <div class="chat-box-content-text">
            <p>{{ msg.content }}</p>
          </div>
          <div class="chat-box-content-ai">
            <img src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" alt="" srcset="">
          </div>
        </div>
        <div class="chat-box-content-l" v-else-if="index<=conversation.length-2">
          <div class="chat-box-content-ai">
            <img src="@/assets/images/ai.png" alt="" srcset="">
          </div>
          <div class="chat-box-content-text">
            <p ref="text">{{ msg.content }}</p>
          </div>
        </div>
      </div>

      <div class="chat-box-content-l">
        <div class="chat-box-content-ai">
          <img src="@/assets/images/ai.png" alt="" srcset="">
        </div>
        <div class="chat-box-content-text">
          <p ref="text" style="min-width: 12px"></p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.chat {
  //width: 1200px;
  width: 100%;
  height: calc(100vh - 300px);
  background: var(--public-background--main--color);
  border-radius: 15px;
  margin: 30px auto;

  overflow: hidden;
  overflow-y: scroll;
  position: relative;
  top: -45px;

  .chat-box {
    display: flex;
    flex-direction: column;
    padding: 20px;

    .chat-box-content-l {
      display: flex;
      align-items: center;
      margin-top: 20px;

      .chat-box-content-ai {
        img {
          width: 50px;
        }
      }

      .chat-box-content-text {
        background-color: var(--public--background--color);
        color: var(--public--color);
        border-radius: 15px;
        padding: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-left: 10px;
      }
    }

    .chat-box-content-r {
      display: flex;
      align-items: center;
      margin-top: 20px;
      justify-content: flex-end;

      .chat-box-content-ai {
        img {
          width: 40px;
          border-radius: 50%;
        }
      }

      .chat-box-content-text {
        background-color: var(--public--background--color);
        color: var(--public--color);
        border-radius: 15px;
        padding: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-right: 10px;
      }
    }
  }

}

.chat::-webkit-scrollbar { //隐藏或取消滚动条
  display: none;
}
</style>