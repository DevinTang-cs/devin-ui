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
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import type { SwitchEmits, SwitchProps } from './types';

defineOptions({
  inheritAttrs: false
})

const props = defineProps<SwitchProps>()
const emits = defineEmits<SwitchEmits>()

const innerValue = ref(props.modelValue)
const checked = computed(() => innerValue.value)

const input = ref<HTMLInputElement>()
const switchValue = () => {
  if(props.disabled) return
  innerValue.value = !checked.value
  emits('update:modelValue', innerValue.value)
  emits('change', innerValue.value)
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
