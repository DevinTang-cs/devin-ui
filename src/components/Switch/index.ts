import type { App } from 'vue'
import Switch from './DeSwitch.vue'


Switch.install = (app: App) => {
  app.component("DeSwitch", Switch)
}

export default Switch

export * from './types'
