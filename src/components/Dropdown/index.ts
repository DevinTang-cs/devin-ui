import type { App } from 'vue'
import Dropdown from './DeDropdown.vue'

Dropdown.install = (app: App) => {
  app.component("DeDropdown", Dropdown)
}

export default Dropdown

export * from './types'
