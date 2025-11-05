<script setup lang="ts">
import {reactive, ref, defineExpose,onMounted } from 'vue'
import rawData from '@/components/RechargeModule/RegchargeModuleData'
const RegchargeModuleData = reactive(rawData)

import axios, {request} from "axios";
import {ElMessage} from "element-plus";
import {Iphone} from "@element-plus/icons-vue";

const dialogShow = ref(false)
const dialogCodeShow = ref(false)
const isChange = ref(0)
const openDialog = () => {
  dialogShow.value = true
}
const onOption = (index) => {
  isChange.value = index
}
const basicAPI = async (method) => {
  try {
    const response = await axios.post('https://ad.fonr.ai/api/pay/payment', {
      // amount: priceValue.value,
      amount:priceValue.value??1,
      option: optionValue.value,
      method: method // 新增支付方式参数
    })
    return response.data.data
    // AboutData.value = response.data.data
  } catch (error) {
    console.error('请求失败:', error)
  }
}
const loading =ref(false);
  const handlePaymentMethodSelect = async (method: string) => {
  // return  alert(111);
  try {
    loading.value =true
    const response = await basicAPI(method);

    const resData = response;
    loading.value =false

    if (resData.status !== 1) {
      ElMessage.error(`Failed to create payment link: ${resData.retCode}`)
      dialogCodeShow.value = false;

      throw new Error(`Failed to create payment link: ${resData.retCode}`);
    }

    const url = resData.payParams.codeUrl;
    window.open(url);
    // window.location.href = url;
  } catch (error) {
    loading.value =false
    console.error('Error in payment process:', error);
  } finally {
    loading.value =false

    return true;
    // setIsLoading(false);
  }
};
const priceValue = ref(0)
const optionValue = ref('')

// const onDialogCode = (price,option) => {
//   const token = localStorage.getItem('token');
//   if (token){
//     priceValue.value = price
//     optionValue.value = option
//     dialogCodeShow.value = true
//   }else {
//     ElMessage.error(`please log in first`)
//   }
// }
const dialogOrderShow = ref(false)

// 订单信息
const orderInfo = ref({
  order_no: '',       // 订单编号
  plan_name: '',      // 产品名称
  duration: '',       // 购买时长
  price: 0,           // 单价
  quantity: 1,        // 数量
  currency: 'RUB',    // 币种
  created_at: ''      // 下单时间
})

// 点击购买后调用
const onDialogCode = (price,plan_name,currency) => {
  const token = localStorage.getItem('token')
  if (!token) {
    return ElMessage.error('请先登录')
  }
      priceValue.value = price
    optionValue.value = plan_name

  // 模拟生成订单信息
  const now = new Date()
  orderInfo.value = {
    order_no: 'AIMEM' + now.getTime(),
    plan_name: plan_name,
    price: price,
    quantity: 1,
    currency: currency,
    created_at: now.toLocaleString()
  }

  dialogOrderShow.value = true
}

// 确认订单并支付
const submitOrder = () => {
  dialogOrderShow.value = false
  dialogCodeShow.value = true // 打开你的支付弹窗
}



const PatList = ref([
  {title: 'CreditCard', value: 'CreditCard'},
  {title: 'paypal', value: 'paypal'},
  {title: 'alipay', value: 'alipay'},
  {title: 'Wechat', value: 'Wechat'},
  {title: 'Unionpay', value: 'Unionpay'},
  {title: 'OnlineWallet', value: 'OnlineWallet'},
  {title: 'Googlepay', value: 'Googlepay'},
  {title: 'Applepay', value: 'Applepay'},
])
const value = ref('RUB')

const options = [
  {
    value: 'RUB',
    label: 'RUB',
  },
  {
    value: 'USD',
    label: 'USD',
  },
  {
    value: 'CNY',
    label: 'CNY',
  },
  {
    value: 'HKD',
    label: 'HKD',
  },
  {
    value: 'KRW',
    label: 'KRW',
  },
  {
    value: 'JPY',
    label: 'JPY',
  },
  {
    value: 'PHP',
    label: 'PHP',
  },
  {
    value: 'IDR',
    label: 'IDR',
  },
  {
    value: 'MYR',
    label: 'MYR',
  },
]
const input  = ref('');



// 币种符号
const currencySymbols = {
  RUB: "₽",
  USD: "$",
  KRW: "₩",
  IDR: "Rp",
  PHP: "₱",
  THB: "฿",
  MYR: "RM",
  HKD: "HK$"
}

// 币种英文名
const currencyNames = {
  RUB: "RUB",
  USD: "USD",
  KRW: "KRW",
  IDR: "IDR",
  PHP: "PHP",
  THB: "THB",
  MYR: "MYR",
  HKD: "HKD"
}

// 汇率（可改成接口获取实时数据）
const exchangeRates = {
  RUB: 80,
  USD: 1,
  KRW: 1320,
  IDR: 16200,
  PHP: 56,
  THB: 35,
  MYR: 4.7,
  HKD: 7.8
}
// 页面初始化时给每个 item 添加 currency 属性
onMounted(() => {
  RegchargeModuleData.forEach(item => {
    item.currency = "RUB" // 默认币种
  })
})

// 转换价格
const convertedPrice = (price, currency) => {
  const result = price * exchangeRates[currency]
  return result % 1 === 0 ? result : result.toFixed(2)
}
// 切换币种时更新文字
const updateText = (item) => {
  item.text = `${currencySymbols[item.currency]}${convertedPrice(item.price, item.currency)}`
}

// 选中卡片
const handleOptionClick = (index) => {
  isChange.value = index
}
const username = localStorage.getItem('username');

defineExpose({
  openDialog
})
</script>

<template>
  <el-dialog v-model="dialogOrderShow" title="Confirm order information" width="500px" style="background: #fff;border-radius: 20px">
    <el-descriptions column="1" border>
      <el-descriptions-item label="User">{{ username }}</el-descriptions-item>
      <el-descriptions-item label="Order No">{{ orderInfo.order_no }}</el-descriptions-item>
      <el-descriptions-item label="Product Name">{{ orderInfo.plan_name }}</el-descriptions-item>
      <el-descriptions-item label="Unit Price">{{ orderInfo.price }}{{ currencySymbols[orderInfo.currency] }}</el-descriptions-item>
      <el-descriptions-item label="Quantity">{{ orderInfo.quantity }}</el-descriptions-item>
      <el-descriptions-item label="Total" label-class-name="font-bold">
      <span class="text-red-500">
        {{ (orderInfo.price * orderInfo.quantity).toFixed(2) }}{{ currencySymbols[orderInfo.currency] }}
      </span>
      </el-descriptions-item>
      <el-descriptions-item label="Order Time">{{ orderInfo.created_at }}</el-descriptions-item>
    </el-descriptions>

    <template #footer>
      <el-button @click="dialogOrderShow = false">Cancel</el-button>
      <el-button type="primary" @click="submitOrder">Confirm & Pay</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogShow" width="1600" style="background: #1e2129;border-radius: 20px;margin-top:25vh">
    <div class="title">
<!--      <p>{{ $t('RechargModule.modules1.title') }}</p>-->
      <p>{{ $t('RechargModule.modules1.text') }}</p>
    </div>
    <div class="content">
      <div
          class="card"
          v-for="(item, index) in RegchargeModuleData"
          :key="item.id"
          :class="{ active: isChange === index }"
          @click="handleOptionClick(index)"
      >
        <!-- 标题和描述 -->
        <div class="card-body-title">
          <p>{{ item.title }}</p>
          <p>{{ item.text }}</p>
        </div>

        <!-- 金额和币种选择 -->
        <div class="card-body-price" style="display: flex; align-items: center; gap: 10px">
          <!-- 左边金额 -->
          <span style="font-size: 16px; font-weight: bold">
    {{ convertedPrice(item.price, item.currency) }} {{ currencySymbols[item.currency] }}
  </span>

          <!-- 右边选择币种 -->
          <el-select
              v-model="item.currency"
              placeholder="选择币种"
              size="small"
              style="width: 160px"
          >
            <el-option
                v-for="(symbol, code) in currencySymbols"
                :key="code"
                :label="currencyNames[code]"
                :value="code"
            />
          </el-select>
        </div>

        <!-- 按钮 -->
        <div class="card-body-but">
          <el-button
              type="primary"
              round
              color="#41FFEC"
              @click.stop="onDialogCode(convertedPrice(item.price, item.currency), item.title,item.currency)"
          >
            BUY NOW
          </el-button>
        </div>

        <!-- 底部描述 -->
        <div class="card-footer" style="min-height: 16vh">
          <div
              class="card-footer-box"
              v-for="child in item.children"
              :key="child.id"
          >
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="14" height="14">
                <path
                    d="M3.821 16.769c-0.311-0.31-0.361-0.793-0.087-1.138l0.64-0.807c0.262-0.331 0.753-0.414 1.1-0.182l5.542 3.699c0.292 0.195 0.795 0.17 1.068-0.052l14.643-11.88c0.329-0.267 0.845-0.244 1.133 0.044l0.361 0.36c0.314 0.313 0.291 0.811-0.038 1.14l-15.716 15.693c-0.489 0.488-1.292 0.467-1.795-0.036l-6.851-6.841z"
                    fill="rgba(0,202,224,1)"
                ></path>
              </svg>
            </div>
            <div>
              <p>{{ child.title }}</p>
            </div>
          </div>
        </div>
      </div>
      <div  class="card "  style="min-height: 27vh">
        <div class="card-body-title  flex flex-col flex-a-c flex-j-c">
          <p>API-Service</p>
          <div style="height: 280px;width: 100%" class=" flex flex-col flex-a-c flex-j-c">
            <el-select
                v-model="value"
                placeholder="Select"
                size="large"
                style="width: 80%"
                class="black-theme"
            >
              <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
              />
            </el-select>
            <el-input v-model="input" type="number" style="width: 240px" class="black-theme" placeholder="" />
            <div class="card-body-but" style="width: 240px">
              <el-button type="primary" round color="#41FFEC;" @click="onDialogCode(input,'API-Service')">BUY NOW</el-button>
            </div>
          </div>
        </div>

      </div>
    </div>
<!--    <div class="flex flex-a-c">-->
<!--      <div>API-Service：</div>-->
<!--      <el-select-->
<!--          v-model="value"-->
<!--          placeholder="Select"-->
<!--          size="large"-->
<!--          style="width: 120px"-->
<!--          class="black-theme"-->
<!--      >-->
<!--        <el-option-->
<!--            v-for="item in options"-->
<!--            :key="item.value"-->
<!--            :label="item.label"-->
<!--            :value="item.value"-->
<!--        />-->
<!--      </el-select>-->
<!--      <el-input v-model="input" style="width: 240px" class="black-theme" placeholder="" />-->
<!--    </div>-->
  </el-dialog>

  <el-dialog v-model="dialogCodeShow" width="500" style="background: #fff;border-radius: 20px">
    <div class="code "v-loading="loading">
      <p>selectPaymentMethod</p>
      <!--      <div class="item box-b" v-for="item in PatList">-->
      <!--        <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">-->
      <!--          <path-->
      <!--              d="M14.25,4.5H26.37c4.18,0,7.44.88,9.24,2.94,1.64,1.87,2.13,3.94,1.65,7A6.09,6.09,0,0,1,39,15.74C40.53,17.5,40.83,20,40.25,23c-1.4,7.18-6.18,9.67-12.29,9.67H27A1.52,1.52,0,0,0,25.51,34l-.07.41L24.25,41.9l-.06.32a1.52,1.52,0,0,1-1.5,1.28H16.38A1.41,1.41,0,0,1,14.86,42c.84-5.36,1.65-10.39,2.49-15.74a5.25,5.25,0,0,1,1.49-.06h4.24c7,0,12.46-2.83,14.06-11l.12-.71A9.21,9.21,0,0,0,36,13.85l-.36-.11-.76-.19c-.26-.06-.52-.11-.8-.15a19.18,19.18,0,0,0-3.13-.23H20.71a1.45,1.45,0,0,0-.66.15,1.52,1.52,0,0,0-.84,1.13q-1.93,12.32-3.89,24.61l0,.11H8.52a1,1,0,0,1-1-1.2l5-32A1.74,1.74,0,0,1,14.25,4.5Z"-->
      <!--              fill="#000000"/>-->
      <!--        </svg>-->
      <!--        <span>{{ item.title }}</span>-->
      <!--      </div>-->
      <div class="payment-methods">
        <button @click="handlePaymentMethodSelect('CreditCard')" class="item" >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="4" width="20" height="16" rx="2" stroke="#000000" stroke-width="2"/>
            <line x1="2" y1="10" x2="22" y2="10" stroke="#000000" stroke-width="2"/>
          </svg>
          <span>CreditCard</span>
        </button>
        <button @click=" handlePaymentMethodSelect('paypal')" class="item" >
          <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M14.25,4.5H26.37c4.18,0,7.44.88,9.24,2.94,1.64,1.87,2.13,3.94,1.65,7A6.09,6.09,0,0,1,39,15.74C40.53,17.5,40.83,20,40.25,23c-1.4,7.18-6.18,9.67-12.29,9.67H27A1.52,1.52,0,0,0,25.51,34l-.07.41L24.25,41.9l-.06.32a1.52,1.52,0,0,1-1.5,1.28H16.38A1.41,1.41,0,0,1,14.86,42c.84-5.36,1.65-10.39,2.49-15.74a5.25,5.25,0,0,1,1.49-.06h4.24c7,0,12.46-2.83,14.06-11l.12-.71A9.21,9.21,0,0,0,36,13.85l-.36-.11-.76-.19c-.26-.06-.52-.11-.8-.15a19.18,19.18,0,0,0-3.13-.23H20.71a1.45,1.45,0,0,0-.66.15,1.52,1.52,0,0,0-.84,1.13q-1.93,12.32-3.89,24.61l0,.11H8.52a1,1,0,0,1-1-1.2l5-32A1.74,1.74,0,0,1,14.25,4.5Z"
                fill="#000000"/>
          </svg>
          <span>PayPal</span>
        </button>
        <!--        <button @click=" handlePaymentMethodSelect('alipay')" class="item">-->
        <!--          <svg width="24" height="24" viewBox="0 0 750 471" xmlns="http://www.w3.org/2000/svg" fill="#000000">-->
        <!--            <rect width="750" height="471" fill="#FFFFFF" rx="40"></rect>-->
        <!--            <path fill="#2BA6DF"-->
        <!--                  d="M99.460353,243.349396 C94.6592864,243.949379 86.2574197,245.749327 81.456353,249.949206 C67.053153,262.548841 75.4550197,284.7482 104.861553,284.7482 C121.665286,284.7482 138.46902,273.948512 151.671953,257.148997 C132.467686,248.149258 116.86422,241.549448 99.460353,243.349396 L99.460353,243.349396 Z"></path>-->
        <!--            <path fill="#2BA6DF"-->
        <!--                  d="M207.034,258.796653 C234.04,267.796393 240.041333,268.396375 240.041333,268.396375 L240.041333,172.39915 C240.041333,156.199618 226.8384,143 210.034667,143 L84.0066667,143 C67.8030667,143 54,156.199618 54,172.39915 L54,298.395508 C54,314.59504 67.2029333,327.794658 84.0066667,327.794658 L210.034667,327.794658 C226.238267,327.794658 240.041333,314.59504 240.041333,298.395508 L240.041333,297.195543 C240.041333,297.195543 192.030667,277.396115 167.4252,265.396462 C151.2216,285.19589 130.216933,297.795525 108.012,297.795525 C70.8037333,297.795525 58.2009333,265.396462 76.2049333,244.397069 C79.8057333,239.597208 86.4072,235.397329 96.6094667,232.997399 C112.212933,229.397503 137.418533,235.397329 160.823733,243.197104 C165.024667,235.397329 168.625467,226.997572 171.026,217.997832 L98.4098667,217.997832 L98.4098667,210.79804 L135.618133,210.79804 L135.618133,196.398456 L90.008,196.398456 L90.008,189.198665 L135.618133,189.198665 L135.618133,170.599202 C135.618133,170.599202 135.618133,167.599289 138.6188,167.599289 L156.6228,167.599289 L156.6228,189.798647 L201.6328,189.798647 L201.6328,196.398456 L156.6228,196.398456 L156.6228,209.598075 L193.230933,209.598075 C189.630133,223.997659 184.228933,237.197277 177.627467,248.596948 C189.630133,252.796826 199.8324,256.396722 207.034,258.796653 L207.034,258.796653 Z"></path>-->
        <!--            <path fill="#3F3A39"-->
        <!--                  d="M325.688933 186.612532L365.297733 272.410052 344.293067 272.410052 333.490667 249.610711 301.083467 249.610711 290.281067 272.410052 276.478 272.410052 316.686933 189.012463C316.686933 189.012463 317.8872 186.612532 320.287733 186.612532 322.088133 186.612532 325.688933 186.612532 325.688933 186.612532L325.688933 186.612532zM304.684267 241.810937L329.889867 241.810937 317.287067 214.811717 304.684267 241.810937 304.684267 241.810937zM392.132267 273.092791L372.928 273.092791 372.928 191.49515C372.928 189.095219 374.128267 187.895254 377.128933 187.895254L392.132267 187.895254 392.132267 273.092791 392.132267 273.092791zM428.140267 272.534187L408.936 272.534187 408.936 210.735973C408.936 208.336042 410.136267 207.136077 413.136933 207.136077L428.140267 207.136077 428.140267 272.534187 428.140267 272.534187zM451.621934 208.418799L464.224734 208.418799 464.224734 214.418625C466.625267 212.618677 469.025801 210.818729 472.026467 210.218747 475.027134 209.018781 478.027801 208.418799 482.228734 208.418799 486.429667 208.418799 490.030467 209.018781 493.031134 210.818729 496.631934 212.618677 499.032467 214.418625 501.433001 217.418539 503.833534 220.418452 505.633934 223.418365 506.834201 227.018261 508.034467 230.618157 508.634601 234.218053 508.634601 238.417932 508.634601 243.817775 508.034467 248.617637 506.234067 252.817515 504.433667 257.017394 502.633267 261.217272 499.632601 264.217186 496.631934 267.217099 493.631267 270.217012 489.430334 272.01696 485.229401 273.816908 481.028467 274.416891 476.227401 274.416891 476.227401L469.625934 274.416891"/>-->
        <!--          </svg>-->
        <!--          <span>Alipay</span>-->


        <!--        </button>-->
        <!--        <button @click=" handlePaymentMethodSelect('Wechat')" class="item">-->
        <!--          <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000" xmlns="http://www.w3.org/2000/svg">-->
        <!--            <path-->
        <!--                d="M19.145 8.993l-9.799 5.608-.07.046a.646.646 0 0 1-.3.068.655.655 0 0 1-.58-.344l-.046-.092-1.83-3.95c-.024-.046-.024-.092-.024-.138 0-.184.139-.321.324-.321.07 0 .14.023.209.069l2.155 1.515c.162.092.348.161.556.161a.937.937 0 0 0 .348-.069l8.275-3.648C16.934 6.273 14.634 5.2 12 5.2c-4.42 0-7.9 3.022-7.9 6.6 0 1.366.5 2.673 1.432 3.781.048.057.12.137.214.235a4 4 0 0 1 1.101 3.102l-.025.297.716-.436a4 4 0 0 1 2.705-.536c.212.033.386.059.52.076.406.054.82.081 1.237.081 4.42 0 7.9-3.022 7.9-6.6 0-.996-.27-1.95-.755-2.807zM6.192 21.943a1 1 0 0 1-1.526-.932l.188-2.259a2 2 0 0 0-.55-1.551A6.993 6.993 0 0 1 4 16.868C2.806 15.447 2.1 13.695 2.1 11.8c0-4.75 4.432-8.6 9.9-8.6s9.9 3.85 9.9 8.6-4.432 8.6-9.9 8.6c-.51 0-1.01-.033-1.499-.098a23.61 23.61 0 0 1-.569-.084 2 2 0 0 0-1.353.268l-2.387 1.456z"/>-->
        <!--          </svg>-->
        <!--          <span>Wechat</span>-->
        <!--        </button>-->
        <button
            @click=" handlePaymentMethodSelect('Unionpay')"
            class="item"
            :style="{
            display:
        'flex',
        alignItems: 'center',
        padding: '10px 15px',
        borderRadius: '5px',
        backgroundColor: '#f5f5f5',
        border: '1px solid #ccc',
        cursor: 'pointer',
        }"
        >
          <svg width="24" height="24" viewBox="0 -139.5 750 750" fill="#000000" xmlns="http://www.w3.org/2000/svg"
               :style="{ marginRight:
        '8px' }">
            <rect fill="#FFFFFF" x="0" y="0" width="750" height="471" rx="40"/>
            <path
                d="M201.809581,55 L344.203266,55 C364.072152,55 376.490206,71.4063861 371.833436,91.4702467 L305.500331,378.94775 C300.843561,399.011611 280.871191,415.417997 261.002305,415.417997 L118.60862,415.417997 C98.7397339,415.417997 86.32168,399.011611 90.9784502,378.94775 L157.311555,91.4702467 C161.968325,71.3018868 181.837211,55 201.706097,55 L201.809581,55 Z"
                fill="#D10429"/>
            <path
                d="M331.750074,55 L495.564902,55 C515.433788,55 506.430699,71.4063861 501.773929,91.4702467 L435.440824,378.94775 C430.784054,399.011611 432.232827,415.417997 412.363941,415.417997 L248.549113,415.417997 C228.576743,415.417997 216.262173,399.011611 221.022427,378.94775 L287.355531,91.4702467 C292.012302,71.3018868 311.881188,55 331.853558,55 L331.750074,55 Z"
                fill="#022E64"/>
            <path
                d="M489.814981,55 L632.208666,55 C652.077552,55 664.495606,71.4063861 659.838836,91.4702467 L593.505731,378.94775 C588.848961,399.011611 568.876591,415.417997 549.007705,415.417997 L406.61402,415.417997 C386.64165,415.417997 374.32708,399.011611 378.98385,378.94775 L445.316955,91.4702467 C449.973725,71.3018868 469.842611,55 489.711498,55 L489.814981,55 Z"
                fill="#076F74"/>
            <path
                d="M465.904754,326.014514 L479.357645,326.014514 L483.186545,312.952104 L469.837137,312.952104 L465.904754,326.014514 Z M476.667067,290.066763 L472.010297,305.532656 C472.010297,305.532656 477.081002,302.920174 479.875064,302.08418 C482.669126,301.457184 486.808478,300.934688 486.808478,300.934688 L490.016475,290.171263 L476.563583,290.171263 L476.667067,290.066763 Z M483.393513,267.912917 L478.94371,282.751814 C478.94371,282.751814 483.910932,280.45283 486.704994,279.721335 C489.499056,278.98984 493.638407,278.780842 493.638407,278.780842 L496.846405,268.017417 L483.496997,268.017417 L483.393513,267.912917 Z M513.093359,267.912917 L495.708083,325.910015 L500.364853,325.910015 L496.742921,337.927431 L492.086151,337.927431 L490.947829,341.584906 L474.390424,341.584906 L475.528745,337.927431 L442,337.927431 L445.311481,326.850508 L448.726446,326.850508 L466.318689,267.912917 L469.837137,256 L486.704994,256 L484.94577,261.956459 C484.94577,261.956459 489.395572,258.716981 493.741891,257.567489 C497.984726,256.417997 522.406899,256 522.406899,256 L518.784967,267.808418 L512.989875,267.808418 L513.093359,267.912917 Z"
                fill="#FEFEFE"/>
          </svg>
          <span>UnionPay</span>
        </button>
        <button @click=" handlePaymentMethodSelect('OnlineWallet')" class="item">
          <img
              src="https://cdn.brandfetch.io/idwxf8KV4T/w/200/h/72/theme/dark/logo.png?c=1dxbfHSJFAPEGdCLU4o5B"
              alt="OnlineWallet"
              width="24"
              height="24"
              :style="{ objectFit: 'contain', marginRight: '10px' }"
          />
          <span>OnlineWallet</span>
        </button>

        <!--        <button @click=" handlePaymentMethodSelect('naverpay')" class="item">-->
        <!--          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">-->
        <!--            <rect width="24" height="24" rx="4" fill="#03C75A"/>-->
        <!--            <path d="M6 7H9.5L12 11.5V7H15V17H11.5L9 12.5V17H6V7Z" fill="white"/>-->
        <!--          </svg>-->

        <!--          <span>Naverpay</span>-->
        <!--        </button>-->
        <!--        <button @click=" handlePaymentMethodSelect('Applepay')" class="item">-->
        <!--            <svg width="24" height="24" viewBox="0 0 32 32" fill="#000000" xmlns="http://www.w3.org/2000/svg">-->
        <!--              <path-->
        <!--                  d="M5.849 11.047c-0.376 0.448-0.975 0.803-1.573 0.751-0.079-0.604 0.219-1.251 0.563-1.652 0.375-0.457 1.031-0.785 1.563-0.812 0.063 0.631-0.183 1.251-0.552 1.713zM6.396 11.917c-0.869-0.053-1.615 0.499-2.027 0.499-0.421 0-1.052-0.473-1.739-0.457-0.891 0.011-1.724 0.520-2.177 1.339-0.943 1.629-0.245 4.041 0.661 5.369 0.443 0.656 0.973 1.375 1.672 1.355 0.661-0.027 0.927-0.437 1.724-0.437 0.807 0 1.036 0.437 1.74 0.421 0.723-0.011 1.181-0.656 1.624-1.312 0.505-0.745 0.713-1.475 0.724-1.511-0.011-0.016-1.401-0.552-1.411-2.167-0.011-1.355 1.093-2 1.140-2.037-0.620-0.937-1.599-1.036-1.932-1.061zM11.412 10.083v9.855h1.515v-3.369h2.095c1.911 0 3.255-1.328 3.255-3.245 0-1.921-1.317-3.240-3.203-3.240zM12.927 11.375h1.745c1.312 0 2.063 0.708 2.063 1.953s-0.751 1.959-2.073 1.959h-1.735zM21.036 20.011c0.953 0 1.833-0.484 2.235-1.256h0.032v1.183h1.400v-4.907c0-1.416-1.124-2.337-2.859-2.337-1.604 0-2.792 0.932-2.833 2.208h1.359c0.115-0.609 0.667-1.005 1.433-1.005 0.927 0 1.443 0.437 1.443 1.240v0.541l-1.885 0.115c-1.761 0.109-2.709 0.833-2.709 2.099 0 1.276 0.980 2.120 2.385 2.120zM21.448 18.844c-0.808 0-1.323-0.391-1.323-0.989 0-0.620 0.495-0.985 1.437-1.043l1.683-0.104v0.557c0 0.923-0.776 1.579-1.803 1.579zM26.573 22.620c1.473 0 2.167-0.573 2.771-2.297l2.656-7.531h-1.536l-1.781 5.817h-0.032l-1.781-5.817h-1.583l2.563 7.172-0.136 0.437c-0.235 0.735-0.609 1.020-1.276 1.020-0.120 0-0.349-0.015-0.443-0.025v1.183c0.088 0.025 0.464 0.036 0.573 0.036z"/>-->
        <!--            </svg>-->
        <!--            <span>Apple Pay</span>-->
        <!--        </button>-->
      </div>

    </div>


  </el-dialog>
</template>
<style>

.el-select__selection{
  height: 100%;
}
.el-select__wrapper{
  background: #000;
  height: 20%;
  box-shadow: 0 0 0 1px #41FFEC inset !important;
}
.el-input__wrapper{
  box-shadow: 0 0 0 1px #41FFEC inset !important;
}
.el-input black-theme{
  background: #000;

}
.el-select__selected-item{
  z-index: 100 !important;
  span{
    color: #fff !important;
  }
}
 .el-input__wrapper,
 .el-select__wrapper {
  background-color: black !important;
  border: 1px solid black !important;
  color: white !important;
}
 .el-input__inner {
  color: white !important;
}
  .black-theme{
    margin-top: 20px;
  }
.el-select__caret{
  color: #41FFEC;
}

</style>

<style scoped lang="less">
.title {
  p:nth-child(1) {
    font-size: 30px;
    font-weight: bold;
    text-align: center;
  }

  p:nth-child(2) {
    text-align: center;
    font-size: 18px;

  }

  a {
    color: var(--public--background--botton--main--color);
  }
}

.code {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 20px;
  flex-direction: column;

  p {
    font-size: 24px;
    color: #000;
    margin-bottom: 30px;
  }

  .item {
    //width: 200px;
    //height: 30px;
    //color: #000;
    //font-size: 20px;
    //padding: 10px;

    margin-top: 10px;
    display: flex;
    -webkit-box-align: center;
    -webkit-align-items: center;
    -moz-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: start;
    -webkit-justify-content: flex-start;
    -moz-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    width: 100%;
    padding: 15px;
    background-color: #fff;
    border: 1px solid #d2d2d7;
    -webkit-border-radius: 12px;
    -moz-border-radius: 12px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 500;
    color: #1d1d1f;
    cursor: pointer;
  }

  .item:hover {
    background-color: #f1f1f1;

  }

}

.content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  align-items: center;
}

.card {
  width: 300px;
  height: 100%;
  background: #17191d;
  padding: 10px;
  border-radius: 10px;
  margin-top: 20px;
  border: 2px solid #293037;

  .card-body-title {
    p:nth-child(1) {
      font-size: 25px;
      font-weight: bold;
    }

    p:nth-child(2) {
      margin-top: 10px;
    }
  }

  .card-body-price {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 20px;

    p:nth-child(1) {
      font-size: 30px;
      font-weight: bold;
    }

    p:nth-child(2) {
      text-decoration: line-through;
    }
  }

  .card-body-but {
    width: 100%;
    margin-top: 20px;

    .el-button {
      width: 100%;
    }
  }

  .card-footer {
    display: flex;
    flex-direction: column;

    .card-footer-box {
      display: flex;
      margin-top: 20px;
    }

    p {
      margin-left: 10px;
    }
  }
}

.active {
  border: solid 3px var(--public--background--botton--main--color);
}
</style>