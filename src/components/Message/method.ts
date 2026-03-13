import DeMessage from "./DeMessage.vue";
import type { CreateMessageProps, MessageContext } from "./types";
import { render, h, shallowReactive } from "vue";

let seed = 1
const instances: MessageContext[] = shallowReactive([])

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
    onDestroy: destroy,
    id
  }
  const vnode = h(DeMessage, newProps)
  console.log("vnode", vnode)
  render(vnode, container)
  document.body.appendChild(container.firstElementChild!)
  const vm = vnode.component!
  const instance = {
    id,
    vnode,
    props: newProps,
    vm
  }
  instances.push(instance)
  return instance
}

export const getLastInstance = () => {
  return instances[instances.length - 1]
}

export const getLastBottomOffset = (id: string) => {
  const idx = instances.findIndex(instance => instance.id === id)
  if(idx <= 0) {
    return 0
  } else {
    const prevInstance = instances[idx - 1]
    return prevInstance?.vm.exposed!.bottomOffset.value
  }
}
