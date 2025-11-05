<script setup lang="ts">
import { useRoute} from "vue-router";
const route = useRoute();
console.log(route);
</script>

<template>
  <div>
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component v-if="route.meta.keepAlive" :is="Component" />
      </keep-alive>
      <component v-if="!route.meta.keepAlive" :is="Component" />
    </router-view>
  </div>
</template>

<style >
* {
  //overflow: auto;
  scrollbar-width: none; /* 适用于 Firefox */
}
*::-webkit-scrollbar {
  display: none; /* 适用于 Chrome、Safari */
}
</style>
