<script setup lang="ts">
import {defineAsyncComponent, ref} from "vue";
import axios from "axios";
import {ElMessage} from "element-plus";

const Aside = defineAsyncComponent(() => import('./aside/index.vue'));
const Header = defineAsyncComponent(() => import('./Header/index.vue'));
const Footer = defineAsyncComponent(() => import('./footer/index.vue'));

</script>
<template>
  <div class="common-layout">
    <el-container>
<!--      <el-aside>-->
<!--        <Aside/>-->
<!--      </el-aside>-->
      <el-container>
        <el-header>
          <Header/>
        </el-header>
        <el-main>

          <router-view/>

        </el-main>
        <el-footer>
          <Footer/>
        </el-footer>
      </el-container>
    </el-container>
  </div>
</template>
<style scoped lang="less">


.el-aside {
  width: 235px;
  height: 100vh;
}

.el-header {
  margin: 0px;
  padding: 0px;
}
</style>
