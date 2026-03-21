import type { App } from 'vue'
import Select from './DeSelect.vue'



Select.install = (app: App) => {
  app.component("DeSelect", Select)
}

export default Select

export * from './types'
