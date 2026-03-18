export interface SwitchProps {
  modelValue: boolean
  disabled?: boolean
  size?: 'small' | 'large'
  activeText?: string
  inactiveText?: string
  name?: string
  id?: string
}

export interface SwitchEmits {
  (e: 'change', value: boolean): void
  (e: 'update:modelValue', value: boolean): void
}
