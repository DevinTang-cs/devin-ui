import useZIndex from "@/hooks/useZIndex";
import DeMessage from "./DeMessage.vue";
import type { CreateMessageProps, MessageContext } from "./types";
import { render, h, shallowReactive } from "vue";

let seed = 1
const instances: MessageContext[] = shallowReactive([])

export const createMessage = (props: CreateMessageProps) => {
  const { nextZIndex } = useZIndex()
  const id = `message_${seed++}`
  const container = document.createElement("div");
  const destroy = () => {
    const idx = instances.findIndex(item => item.id === id)
    if(idx === -1) return
    instances.splice(idx, 1)
    render(null, container)
  }
  // 手动调用删除，调整组件中的visible的值
  const manualDestroy = () => {
    const instance = instances.find(item => item.id === id)
    if(instance) {
      instance.vm.exposed!.visible.value = false
    }
  }
  const newProps = {
    ...props,
    onDestroy: destroy,
    id,
    zIndex: nextZIndex()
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
    vm,
    destroy: manualDestroy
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
