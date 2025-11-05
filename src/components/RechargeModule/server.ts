// import express, { Request, Response } from 'express'
import axios from 'axios'
import crypto from 'crypto'
import moment from 'moment'

const API_URL = "https://da.yidacoins.com/api/pay/create_order"; // Replace with your actual API URL
const API_NO = "20000093"; // Replace with your actual API key
const API_KEY = "2USGQ4ERIRWXIOOSWDIJWWNOG1DUK2DIR8DBU5APGUTD7W2TABBS2LHLXXO7884X41EA8RJRQRL1J0A142WQEDCPTTTIKLDFQWEDFYUKULMDDHLU3OV9PCPSUXYRYLZX"; // Replace with your actual API secret

const getSignString = (params: Record<string, any>): string => {
  return Object.keys(params)
      .sort()
      .map((key) => `${key}=${params[key]}`)
      .join('&')
}

const getSign = (data: Record<string, any>): string => {
  let signStr = getSignString(data) + '&key=' + API_KEY
  return crypto.createHash('md5').update(signStr).digest('hex').toUpperCase()
}

const randomFixedLenInt = (len = 6): number => {
  return Math.ceil(Math.random() * Math.pow(10, len))
}
export const pay2222 = async (amount: number, method: string) => {
    try {
      // const { amount, method } = req.body as { amount: number; method: string }
      let productId = '8023'

      switch (method) {
        case 'wechat': productId = '8021'; break
        case 'CreditCard': productId = '9008'; break
        case 'paypal': productId = '9015'; break
        case 'alipay': productId = '8020'; break
        case 'Unionpay': productId = '8023'; break
        case 'Kakaopay': productId = '9009'; break
        case 'Googlepay': productId = '9013'; break
        case 'Applepay': productId = '9014'; break
      }

      let orderNo = "P" + moment().format("MMDDHHmmss") + randomFixedLenInt(8)
      let data = {
        mchId: API_NO,
        appId: "",
        productId,
        mchOrderNo: orderNo,
        amount: Number(amount) * 100,
        currency: "cny",
        clientIp: "47.243.47.98",
        device: "pc",
        returnUrl: "https://www.google.com",
        notifyUrl: "https://www.qw88.online/api/payment/notify",
        subject: method,
        body: method
      }

      let sign = getSign(data)
      let reqData = { ...data, sign }
      const newUrl = `${API_URL}?${getSignString(reqData)}`

      const response = await axios.get(newUrl, { headers: { 'Content-Type': 'application/json' } })

      console.log('response.data===',response.data)

      // res.json(response.data)
    } catch (error) {
      console.error("Proxy error:", error)
      res.status(500).json({ error: "Internal Server Error" })
    }
  }
