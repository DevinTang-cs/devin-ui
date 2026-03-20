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
      'is-suffix': $slots.suffix,
      'is-focus': isFocus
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
        <span class="de-input__prefix" v-if="$slots.prefix">
          <slot name="prefix"></slot>
        </span>
        <input
          class="de-input__inner"
          :type="showPassword ? (passwordVisible ? 'text' : 'password') : type"
          :disabled="disabled"
          v-model="innerValue"
          @input="handleInput"
          @focus="handleFocus"
          @blur="handleBlur"
          @change="handleChange"
          :readonly="readonly"
          :autocomplete="autocomplete"
          :placeholder="placeholder"
          :autofocus="autofocus"
          :form="form"
          v-bind="attrs"
          ref="inputRef"
        />
        <!-- suffix slot -->
        <span class="de-input__suffix" v-if="$slots.suffix || showClear || showPasswordArea" @click="keepFocus">
          <slot name="suffix"></slot>
          <de-icon icon="circle-xmark" v-if="showClear" class="de-input__clear" @click="clear" @mousedown.prevent="NNOP"></de-icon>
          <de-icon
            icon="eye"
            v-if="showPasswordArea && passwordVisible"
            class="de-input__password"
            @click="togglePasswordVisible"
          ></de-icon>
          <de-icon
            icon="eye-slash"
            v-if="showPasswordArea && !passwordVisible"
            class="de-input__password"
            @click="togglePasswordVisible"
          ></de-icon>
        </span>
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
        v-bind="attrs"
        :disabled="disabled"
        v-model="innerValue"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        @change="handleChange"
        :readonly="readonly"
        :autocomplete="autocomplete"
        :placeholder="placeholder"
        :autofocus="autofocus"
        :form="form"
        ref="inputRef"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { formItemContextKey } from '../Form/types';
import DeIcon from '../Icon/DeIcon.vue';
import type { InputEmits, InputProps } from './types';
import { computed, ref, useAttrs, watch, type Ref, nextTick, inject } from 'vue';

defineOptions({
  inheritAttrs: false
})

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  autocomplete: 'off',
})

const emits = defineEmits<InputEmits>()

const attrs = useAttrs()

const inputRef = ref() as Ref<HTMLInputElement>

const innerValue = ref(props.modelValue)

const isFocus = ref(false)
const showClear = computed(() => {
  return props.clearable && !props.disabled && !!innerValue.value && isFocus.value
})

const passwordVisible = ref(false)
const showPasswordArea = computed(() => {
  return props.showPassword && !props.disabled && !!innerValue.value
})

const formItemContext = inject(formItemContextKey, null)

const runValidation = (trigger?: string) => {
  formItemContext?.validate(trigger).catch((e) => console.log(e))
}

const keepFocus = async () => {
  await nextTick()
  inputRef.value.focus()
}

const handleInput = () => {
  emits('update:modelValue', innerValue.value)
  emits('input', innerValue.value)
  runValidation('input')
}

const handleChange = () => {
  emits('change', innerValue.value)
  runValidation('change')
}

const handleFocus = (e: FocusEvent) => {
  isFocus.value = true
  emits('focus', e)
}

const handleBlur = (e: FocusEvent) => {
  isFocus.value = false
  emits('blur', e)
  runValidation('blur')
}

const clear = () => {
  innerValue.value = ''
  emits("update:modelValue", '')
  emits('clear')
  emits('input', '')
  emits('change', '')
}

const togglePasswordVisible = () => {
  passwordVisible.value = !passwordVisible.value
}

watch(() => props.modelValue, (newValue) => {
  innerValue.value = newValue
})

const NNOP = () => {}

defineExpose({
  ref: inputRef,
})
</script>

<style scoped>

</style>
