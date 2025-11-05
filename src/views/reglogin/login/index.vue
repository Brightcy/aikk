<script setup lang="ts">
  import {ref,} from 'vue'
  import { useRouter} from 'vue-router'

  //切换登录或注册
  import axios from "axios";
  import {ElMessage} from "element-plus";
  const router = useRouter()
  const email = ref('')
  const password = ref('')

  const errorMsg = ref('');

  const onLoginBut = async (res)=>{
    errorMsg.value = ''
    try {
      const response = await axios.post('https://ad.fonr.ai/api/user/login', {
        account: email.value,
        password: password.value,
      })
      if (response.data.code == 0){
        errorMsg.value = response.data.msg
      }else {
        const data = response.data.data.userinfo
        localStorage.setItem('username', data.username)
        localStorage.setItem('token', data.token)

        ElMessage({
          message: 'Login succeeded.',
          type: 'success',
        })
        setTimeout(() => {
          window.location.href="/"
          // router.push('/')
        }, 1500)



      }

    } catch (error) {
      console.error('请求失败:', error)
    }
  }


</script>

<template>
  <div class="login-container">
    <div class="logo">
      <img src="@/assets/images/logo.png" alt="" srcset="">
    </div>
    <div class="login-box" >
      <div class="login-box-form">
        <div class="login-box-title">
          <p>{{ $t('LoginPage.title') }}</p>
        </div>
        <div class="login-box-cot">
          <input type="text" :placeholder="$t('LoginPage.Email')" v-model="email">
        </div>
        <div class="login-box-cot">
          <input type="password" :placeholder="$t('LoginPage.Password')" v-model="password">
        </div>
        <div class="login-box-cot active">
          <input type="submit" id="active" :value="$t('LoginPage.Submit')"   @click="onLoginBut('login')"></input>
        </div>
        <span class="error-msg">{{errorMsg}}</span>

        <div class="login-box-footer">
          <router-link to="/">
            <div class="login-box-footer-links">
              <p>{{$t('LoginPage.Home')}}</p>
              <span></span>
            </div>
          </router-link>
        <router-link to="/register">
          <div class="login-box-footer-links">
            <p>{{$t("LoginPage.Register")}}</p>
            <span></span>
          </div>
        </router-link>
        </div>
      </div>

    </div>
  </div>

</template>

<style scoped lang="less">
.login-container {
  width: 100%;
  height: calc(100vh - 40px);
  .logo{
    margin: 20px
  }
}
.login-box{

  .login-box-form{
    display: flex;
    width: 600px;
    height: 600px;
    margin: 0 auto;
    flex-direction: column;
    justify-content: center;
    background: var(--public-background--main--color);
    border-radius: 10px;
    align-items: center;
    .login-box-title{
      text-align: center;
      font-size: 36px;

      font-weight: bold;
    }
    .error-msg{
      margin-top: 6px;
      height: 20px;
      font-size: 20px;
      color: red;
    }
    .login-box-cot{
      margin-top: 30px;
      input{
        padding: 0 20px;
        width: 400px;
        outline: none;
        border: none;
        height: 60px;
        border-radius: 10px;
        -webkit-box-sizing: border-box;
        -moz-box-sizing: border-box;
        box-sizing: border-box;
      }
      #but{
        color: #000;
        font-weight: bold;
        font-size: 20px;
      }
      #active{
        background: #3371E4;
        color: #fff;
        font-weight: bold;
        font-size: 20px;
        cursor: pointer;

      }
    }

  }
  .login-box-footer{
    display: flex;
    justify-content: space-around;
    width: 100%;
    .login-box-footer-links{
      margin-top: 10px;
      p{
        font-size: 20px;
        &:hover{
          cursor: pointer;
        }
      }
      span{
        width: 100%;
        display: block;
        height: 2px;
        background: #FFFFFF;
        margin-top: 5px;
      }
    }
  }

}
</style>