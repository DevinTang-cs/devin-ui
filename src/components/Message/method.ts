import DeMessage from "./DeMessage.vue";
import type { CreateMessageProps } from "./types";
import { render, h } from "vue";

export const createMessage = (props: CreateMessageProps) => {
  const container = document.createElement("div");
  const destroy = () => {
    render(null, container)
  }
  const newProps = {
    ...props,
    onDestroy: destroy
  }
  const vnode = h(DeMessage, newProps)
  render(vnode, container)
  document.body.appendChild(container.firstElementChild!)
}
