<template>
    <div class="waterfall">
            <div class="waterfall-content" v-for='item in list' :key='item.id'>
              <img :src="item.src" alt="" srcset="">
            </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'
const props = defineProps({
  WaterfallData: {
    type: Array
  }
})
const list = computed(() => {
  return props.WaterfallData
})
</script>

<style lang="less" scoped>
.waterfall{
  column-count: 3;
  column-gap: 10px;
  margin-top: 20px;
  .waterfall-content{
    img{
      width: 100%;
      border-radius: 10px;
    }
  }
}
</style>

