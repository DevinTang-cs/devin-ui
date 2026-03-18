export type SwitchValueType = boolean | string | number

export interface SwitchProps {
  modelValue: SwitchValueType
  disabled?: boolean
  size?: 'small' | 'large'
  activeText?: string
  inactiveText?: string
  name?: string
  id?: string
  activeValue?: SwitchValueType
  inactiveValue?: SwitchValueType
}

export interface SwitchEmits {
  (e: 'change', value: SwitchValueType): void
  (e: 'update:modelValue', value: SwitchValueType): void
}
