import type { App } from 'vue'
import Icon from './DeIcon.vue'

Icon.install = (app: App) => {
  app.component("DeIcon", Icon)
}

export default Icon

export * from './types'
