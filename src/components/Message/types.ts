import type { ComponentInternalInstance, VNode } from "vue";

export interface MessageProps {
  message?: string | VNode;
  duration?: number;
  showClose?: boolean;
  type?: 'success' | 'warning' | 'info' | 'error';
  onDestroy: () => void;
  offset?: number;
  id: string;
}

export type CreateMessageProps = Omit<MessageProps, 'onDestroy' | 'id'>

export interface MessageContext {
  id: string;
  vnode: VNode;
  props: MessageProps;
  vm: ComponentInternalInstance
}
