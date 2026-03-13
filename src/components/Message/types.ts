import type { VNode } from "vue";

export interface MessageProps {
  message?: string | VNode;
  duration?: number;
  showClose?: boolean;
  type?: 'success' | 'warning' | 'info' | 'error';
  onDestroy: () => void;
}

export type CreateMessageProps = Omit<MessageProps, 'onDestroy'>
