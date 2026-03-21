import type { App } from 'vue'
import Collapse from './DeCollapse.vue'
import CollapseItem from './DeCollapseItem.vue'

Collapse.install = (app: App) => {
  app.component("DeCollapse", Collapse)
}

CollapseItem.install = (app: App) => {
  app.component("DeCollapseItem", CollapseItem)
}

export default Collapse
export { CollapseItem }

export * from './types'
