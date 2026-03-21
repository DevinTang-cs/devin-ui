import type { App } from 'vue'
import Form from './DeForm.vue'
import FormItem from './DeFormItem.vue'

Form.install = (app: App) => {
  app.component("DeForm", Form)
}

FormItem.install = (app: App) => {
  app.component("DeFormItem", FormItem)
}

export default Form
export { FormItem }

export * from './types'
