import type { App } from 'vue'
import Message from './DeMessage.vue'
import { createMessage } from './method'


Message.install = (app: App) => {
  app.component("DeMessage", Message)
}

export default Message
export {
  createMessage
}
export * from './types'
