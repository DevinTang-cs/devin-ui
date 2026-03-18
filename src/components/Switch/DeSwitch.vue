<template>
  <div
    class="de-switch"
    :class="{
      [`de-switch--${size}`]: size,
      'is-disabled': disabled,
      'is-checked': checked
    }"
    @click="switchValue"
  >
    <input
      class="de-switch__input"
      type="checkbox"
      role='switch'
      :name="name"
      :disabled="disabled"
      @keydown.enter="switchValue"
      ref="input"
    />
    <div class="de-switch__core">
      <div class="de-switch__core-action"></div>
      <div class="de-switch__core-inner">
        <span v-if="activeText || inactiveText" class="de-switch__core-inner-text">
          {{ checked ? activeText : inactiveText }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import type { SwitchEmits, SwitchProps } from './types';

defineOptions({
  inheritAttrs: false
})

const props = withDefaults(defineProps<SwitchProps>(), {
  activeValue: true,
  inactiveValue: false
})
const emits = defineEmits<SwitchEmits>()

const innerValue = ref(props.modelValue)
const checked = computed(() => innerValue.value === props.activeValue)

const input = ref<HTMLInputElement>()
const switchValue = () => {
  if(props.disabled) return
  const newValue = checked.value ? props.inactiveValue : props.activeValue
  innerValue.value = newValue
  emits('update:modelValue', newValue)
  emits('change', newValue)
}

onMounted(() => {
  input.value!.checked = checked.value
})

watch(checked, newValue => {
  input.value!.checked = newValue
})

watch(() => props.modelValue, (newValue) => {
  innerValue.value = newValue
})

</script>

<style scoped>

</style>
