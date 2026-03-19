<template>
  <div
    class="de-select"
    :class="{
      'is-disabled': disabled
    }"
    @click="toggleDropdown"
  >
    <DeTooltip
      placement="bottom-start"
      manual
      ref="tooltipRef"
      :propper-options="popperOption"
      @click-outside="controlDropDown(false)"
    >
      <DeInput
        v-model="states.inputValue"
        :disabled="disabled"
        :placeholder="placeholder"
        readonly
        ref="inputRef"
      >
        <template #suffix>
          <DeIcon icon="angle-down" class="header-angle" :class="{ 'is-active': isDropdownShow }"></DeIcon>
        </template>
      </DeInput>
      <template #content>
        <ul class="de-select__menu">
          <template v-for="(item, index) in options" :key="index">
            <li
              class="de-select__menu-item"
              :class="{ 'is-disabled': disabled, 'is-selected': states.selectedOption?.value === item.value }"
              :id="`select-item-${item.value}`"
              @click.stop="itemSelect(item)"
            >
              {{ item.label }}
            </li>
          </template>
        </ul>
      </template>
    </DeTooltip>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, type Ref } from 'vue';
import DeInput from '../Input/DeInput.vue';
import DeTooltip from '../Tooltip/DeTooltip.vue';
import type { SelectEmits, SelectOption, SelectProps, SelectStates } from './types';
import type { TooltipInstance } from '../Tooltip/types';
import type { InputInstance } from '../Input/types';
import DeIcon from '../Icon/DeIcon.vue';

const findOption = (value: string) => {
  const option = props.options.find(option => option.value === value)
  return option ? option : null
}

const props = defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()
const initialOption = findOption(props.modelValue)
const states = reactive<SelectStates>({
  inputValue: initialOption ? initialOption.label : '',
  selectedOption: initialOption
})
const tooltipRef = ref() as Ref<TooltipInstance>
const isDropdownShow = ref(false)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const popperOption: any = {
  modifiers: [
    {
      name: 'offset',
      options: {
        offset: [0, 9],
      },
    },
    {
      name: 'sameWidth',
      enabled: true,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      fn: ({state}: {state: any}) => {
        state.styles.popper.width = `${state.rects.reference.width}px`
      },
      phase: 'beforeWrite',
      requires: ['computedStyles'],
    }
  ]
}
const inputRef = ref() as Ref<InputInstance>

const controlDropDown = (show: boolean) => {
  if(show) {
    tooltipRef.value.show()
  } else {
    tooltipRef.value.hide()
  }
  isDropdownShow.value = show
  emits('visible-change', show)
}

const toggleDropdown = () => {
  if(props.disabled) return
  if(isDropdownShow.value) {
    controlDropDown(false)
  } else {
    controlDropDown(true)
  }
}

const itemSelect = (e: SelectOption) => {
  if(e.disabled) return
  states.inputValue = e.label
  states.selectedOption = e
  emits('change', e.value)
  emits('update:modelValue', e.value)
  controlDropDown(false)
  inputRef.value.ref.focus()
}
</script>

<style scoped>

</style>
