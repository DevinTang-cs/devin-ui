export interface InputProps {
  type?: string
  modelValue: string
  size?: 'small' | 'large'
  disabled?: boolean
  clearable?: boolean
  showPassword?: boolean
}

export interface InputEmits {
  (e: 'update:modelValue', value: string): void
  (e: 'input', value: string): void
  (e: 'change', value: string): void
  (e: 'clear'): void
  (e: 'enter'): void
}
