<template>
  <div
    class="de-input"
    :class="{
      [`de-input--${size}`]: size,
      [`de-input--${type}`]: type,
      'is-disable': disabled,
      'is-prepend': $slots.prepend,
      'is-append': $slots.append,
      'is-prefix': $slots.prefix,
      'is-suffix': $slots.suffix
    }"
  >
    <!-- input -->
    <template v-if="type !== 'textarea'">
      <!-- prepend slot -->
      <div v-if="$slots.prepend" class="de-input__prepend">
        <slot name="prepend"></slot>
      </div>
      <div class="de-input__wrapper">
        <!-- prefix slot -->
        <div class="de-input__prefix" v-if="$slots.prefix">
          <slot name="prefix"></slot>
        </div>
        <input
          class="de-input__inner"
          :type="type"
          :disabled="disabled"
          v-model="innerValue"
          @input="handleInput"
        />
        <!-- suffix slot -->
        <div class="de-input__suffix" v-if="$slots.suffix">
          <slot name="suffix"></slot>
        </div>
      </div>
      <!-- append slot -->
      <div v-if="$slots.append" class="de-input__append">
        <slot name="append"></slot>
      </div>
    </template>
    <!-- textarea -->
    <template v-else>
      <textarea
        class="de-textarea__wrapper"
        :disabled="disabled"
        v-model="innerValue"
        @input="handleInput"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import type { InputEmits, InputProps } from './types';
import { ref, watch } from 'vue';

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
})

const emits = defineEmits<InputEmits>()

const innerValue = ref(props.modelValue)
const handleInput = () => {
  emits('update:modelValue', innerValue.value)
  console.log('input', innerValue.value)
}

watch(() => props.modelValue, (newValue) => {
  innerValue.value = newValue
})
</script>

<style scoped>

</style>
