import DeMessage from "./DeMessage.vue";
import type { CreateMessageProps, MessageContext } from "./types";
import { render, h } from "vue";

let seed = 1
const instances: MessageContext[] = []

export const createMessage = (props: CreateMessageProps) => {
  const id = `message_${seed++}`
  const container = document.createElement("div");
  const destroy = () => {
    const idx = instances.findIndex(item => item.id === id)
    if(idx === -1) return
    instances.splice(idx, 1)
    render(null, container)
  }
  const newProps = {
    ...props,
    onDestroy: destroy
  }
  const vnode = h(DeMessage, newProps)
  render(vnode, container)
  document.body.appendChild(container.firstElementChild!)
  const instance = {
    id,
    vnode,
    props: newProps
  }
  instances.push(instance)
  return instance
}

export const getLastInstance = () => {
  return instances[instances.length - 1]
}

export const getLastBottomOffset = () => {
  // const lastInstance = getLastInstance()
  return 0
}
