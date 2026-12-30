import Vue from "vue"
import zhCN from "../lang/zh-CN.json"
import enUS from "../lang/en-US.json"

const STORAGE_KEY = "all-fc.locale"
const MESSAGES = { cn: zhCN, en: enUS }
const LOCALES = [
  { code: "cn", name: "简体中文", iso: "zh-CN" },
  { code: "en", name: "English", iso: "en-US" },
]

const state = Vue.observable({ locale: "cn" })

function translate(locale, key, params) {
  const dict = MESSAGES[locale] || MESSAGES.cn
  let message = dict[key]
  if (message === undefined) message = MESSAGES.en[key]
  if (message === undefined) return key
  if (params && typeof message === "string") {
    return message.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
    )
  }
  return message
}

const i18n = {
  locales: LOCALES,
  get locale() {
    return state.locale
  },
  set locale(code) {
    if (!MESSAGES[code]) return
    state.locale = code
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, code)
      } catch (error) {}
      const meta = LOCALES.find(item => item.code === code)
      if (meta) document.documentElement.setAttribute("lang", meta.iso)
    }
  },
  setLocale(code) {
    this.locale = code
  },
  t(key, params) {
    return translate(state.locale, key, params)
  },
}

export default ({ app }, inject) => {
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved && MESSAGES[saved]) state.locale = saved
    } catch (error) {}
  }
  inject("i18n", i18n)
  Vue.prototype.$t = (key, params) => translate(state.locale, key, params)
}
