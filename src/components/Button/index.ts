import type { App } from 'vue'
import Button from './DeButton.vue'

Button.install = (app: App) => {
  app.component("DeButton", Button)
}

export default Button

export * from './types'
