import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import { vuetifyDefaults, vuetifySessionOptions } from '@data-fair/lib-vuetify'
import '@data-fair/lib-vuetify/style/global.scss'
import { createReactiveSearchParams } from '@data-fair/lib-vue/reactive-search-params.js'
import { createLocaleDayjs } from '@data-fair/lib-vue/locale-dayjs.js'
import { createSession } from '@data-fair/lib-vue/session.js'
import { createUiNotif } from '@data-fair/lib-vue/ui-notif.js'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import dFrameContent from '@data-fair/frame/lib/vue-router/d-frame-content.js'
import DOMPurify from 'dompurify'

(async function () {
  const router = createRouter({ history: createWebHistory($sitePath + '/openapi-viewer/'), routes })
  dFrameContent(router)
  const reactiveSearchParams = createReactiveSearchParams(router)
  const uiNotif = createUiNotif()
  const vuetifyOptions = {
    defaults: vuetifyDefaults('en'),
    icons: { defaultSet: 'mdi', aliases, sets: { mdi } }
  }

  let session, localeDayjs, i18n
  if ($uiConfig.useSimpleDirectory) { // Don't integrate session in standalone mode
    session = await createSession({ directoryUrl: $sitePath + '/simple-directory' })
    localeDayjs = createLocaleDayjs(session.state.lang)
    i18n = createI18n({ locale: session.state.lang })
    Object.assign(vuetifyOptions, vuetifySessionOptions(session))
  } else {
    i18n = createI18n({ locale: 'en' })
  }

  const vuetify = createVuetify(vuetifyOptions)
  const app = createApp(App)
    .use(router)
    .use(reactiveSearchParams)
    .use(uiNotif)
    .use(vuetify)
    .use(i18n)

  const vSafeHtml = {
    beforeMount (el: HTMLElement, binding: any) {
      el.innerHTML = DOMPurify.sanitize(binding.value)
    },
    updated (el: HTMLElement, binding: any) {
      // called on every update of the parent component, not only when the value changes
      if (binding.value === binding.oldValue) return
      el.innerHTML = DOMPurify.sanitize(binding.value)
    }
  }

  app.directive('safe-html', vSafeHtml)

  if ($uiConfig.useSimpleDirectory) {
    app.use(session!)
      .use(localeDayjs!)
  }

  app.mount('#app')
})()
