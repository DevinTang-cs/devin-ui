import type { App } from 'vue'
import Input from './DeInput.vue'

Input.install = (app: App) => {
  app.component("DeDeInput", Input)
}

export default Input

export * from './types'
