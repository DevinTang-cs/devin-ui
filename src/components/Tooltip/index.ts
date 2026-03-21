import type { App } from 'vue'
import Tooltip from './DeTooltip.vue'

Tooltip.install = (app: App) => {
  app.component("DeTooltip", Tooltip)
}

export default Tooltip

export * from './types'
