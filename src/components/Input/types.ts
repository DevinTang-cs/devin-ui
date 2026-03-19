export interface InputProps {
  type?: string
  modelValue: string
  size?: 'small' | 'large'
  disabled?: boolean
  clearable?: boolean
  showPassword?: boolean
  placeholder?: string
  readonly?: boolean
  autofocus?: boolean
  autocomplete?: string
  form?: string
}

export interface InputEmits {
  (e: 'update:modelValue', value: string): void
  // 值变化
  (e: 'input', value: string): void
  // 值改变且blur
  (e: 'change', value: string): void
  (e: 'focus', value: FocusEvent): void
  (e: 'blur', value: FocusEvent): void
  (e: 'clear'): void
}

export interface InputInstance {
  ref: HTMLInputElement | HTMLTextAreaElement
}
