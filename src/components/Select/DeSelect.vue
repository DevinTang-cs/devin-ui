<template>
  <div
    class="de-select"
    :class="{
      'is-disabled': disabled
    }"
    @click="toggleDropdown"
    @mouseenter="states.mouseHover = true"
    @mouseleave="states.mouseHover = false"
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
        :placeholder="filteredPlaceHolder"
        :readonly="!filterable || !isDropdownShow"
        @input="debounceOnFilter"
        ref="inputRef"
        @keydown="handleKeyDown"
      >
        <template #suffix>
          <DeIcon icon="circle-xmark" v-if="showClearIcon" class="de-input__clear" @click="onClear" @mousedown.prevent="NNOP"/>
          <DeIcon icon="angle-down" v-else class="header-angle" :class="{ 'is-active': isDropdownShow }"></DeIcon>
        </template>
      </DeInput>
      <template #content>
        <div class="de-select__loading" v-if="states.loading">
          <DeIcon icon="spinner" spin/>
        </div>
        <div class="de-select__nodata" v-else-if="filterable && filteredOptions.length === 0">
          no data ...
        </div>
        <ul class="de-select__menu" v-else>
          <template v-for="(item, index) in filteredOptions" :key="index">
            <li
              class="de-select__menu-item"
              :class="{
                'is-disabled': item.disabled,
                'is-selected': states.selectedOption?.value === item.value,
                'is-highlighted': states.highlightIndex === index
              }"
              :id="`select-item-${item.value}`"
              @click.stop="itemSelect(item)"
            >
              <!-- {{ item.label }} -->
              <RenderVnode :vNode="renderLabel ? renderLabel(item) : item.label"></RenderVnode>
            </li>
          </template>
        </ul>
      </template>
    </DeTooltip>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, type Ref, watch } from 'vue';
import DeInput from '../Input/DeInput.vue';
import DeTooltip from '../Tooltip/DeTooltip.vue';
import type { SelectEmits, SelectOption, SelectProps, SelectStates } from './types';
import type { TooltipInstance } from '../Tooltip/types';
import type { InputInstance } from '../Input/types';
import DeIcon from '../Icon/DeIcon.vue';
import RenderVnode from '../Common/RenderVnode';
import { debounce, isFunction } from 'lodash-es';

const findOption = (value: string) => {
  const option = props.options.find(option => option.value === value)
  return option ? option : null
}

const props = withDefaults(defineProps<SelectProps>(),{
  options: () => []
})
const timeout = computed(() => {
  return props.remote ? 300 : 0
})
const emits = defineEmits<SelectEmits>()
const initialOption = findOption(props.modelValue)
const states = reactive<SelectStates>({
  inputValue: initialOption ? initialOption.label : '',
  selectedOption: initialOption,
  mouseHover: false,
  loading: false,
  highlightIndex: -1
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

const filteredOptions = ref(props.options)
watch(() => props.options, (newOptions: SelectOption[]) => {
  filteredOptions.value = newOptions
})

const generateFilterOptions = async (searchValue: string) => {
  if(!props.filterable) return
  if(props.filterMethod && isFunction(props.filterMethod)) {
    filteredOptions.value = props.filterMethod(searchValue)
  } else if(props.remote && props.remoteMethod && isFunction(props.remoteMethod)) {
    states.loading = true
    try {
      filteredOptions.value = await props.remoteMethod(searchValue)
    } catch(e) {
      console.log(e)
      filteredOptions.value = []
    } finally {
      states.loading = false
    }
  } else {
    filteredOptions.value = props.options.filter(option => option.label.includes(searchValue))
  }
  states.highlightIndex = -1
}

const onFilter = () => {
  generateFilterOptions(states.inputValue)
}

const debounceOnFilter = debounce(() => {
  onFilter()
}, timeout.value)

const filteredPlaceHolder = computed(() => {
  return (props.filterable && states.selectedOption && isDropdownShow.value) ?
    states.selectedOption.label : props.placeholder
})

const controlDropDown = (show: boolean) => {
  if(show) {
    // filter
    // 之前选择过
    if(props.filterable && states.selectedOption){
      states.inputValue = ''
    }
    tooltipRef.value.show()
    if(props.filterable) {
      generateFilterOptions(states.inputValue)
    }
  } else {
    tooltipRef.value.hide()
    // blur将之前选择的值回灌
    if(props.filterable) {
      states.inputValue = states.selectedOption ? states.selectedOption.label : ''
    }
    states.highlightIndex = -1
  }
  isDropdownShow.value = show
  emits('visible-change', show)
}

const showClearIcon = computed(() => {
  // hover
  // clearable true
  // inputValue&&selection（必须有选项）
  // input值不为空
  return props.clearable && states.mouseHover && states.selectedOption && states.inputValue.trim() !== ''
})

const onClear = () => {
  states.inputValue = ''
  states.selectedOption = null
  emits('clear')
  emits('change', '')
  emits('update:modelValue', '')
}

const NNOP = () => {}

const toggleDropdown = () => {
  if(props.disabled) return
  if(isDropdownShow.value) {
    controlDropDown(false)
  } else {
    controlDropDown(true)
  }
}

watch(() => props.modelValue, (val) => {
  const option = findOption(val)
  states.selectedOption = option
  states.inputValue = option ? option.label : ''
})
const itemSelect = (e: SelectOption) => {
  if(e.disabled) return
  states.inputValue = e.label
  states.selectedOption = e
  emits('change', e.value)
  emits('update:modelValue', e.value)
  controlDropDown(false)
  inputRef.value.ref.focus()
}

const handleKeyDown = (e: KeyboardEvent) => {
  switch(e.key) {
    case 'Enter':
      if(!isDropdownShow.value){
        controlDropDown(true)
      } else {
        if(states.highlightIndex > -1 && filteredOptions.value[states.highlightIndex]){
          itemSelect(filteredOptions.value[states.highlightIndex]!)
        } else {
          controlDropDown(false)
        }
      }
      break
    case 'Escape':
      if(isDropdownShow.value) {
        controlDropDown(false)
      }
      break
    case 'ArrowUp':
      e.preventDefault()
      if(filteredOptions.value.length>0){
        if(states.highlightIndex === -1 || states.highlightIndex === 0){
          states.highlightIndex = filteredOptions.value.length - 1
        } else {
          states.highlightIndex--
        }
      }
      break
    case 'ArrowDown':
      e.preventDefault()
      if(filteredOptions.value.length>0){
        if(states.highlightIndex === -1 || states.highlightIndex === filteredOptions.value.length - 1){
          states.highlightIndex = 0
        } else {
          states.highlightIndex++
        }
      }
      break
    default:
      break
  }
}
</script>

<style scoped>

</style>
