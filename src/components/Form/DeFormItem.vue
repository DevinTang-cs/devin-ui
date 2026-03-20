<template>
  <div
    class="de-form-item"
  >
    <label class="de-form-item__label">
      <slot name="label" :label="label">
        {{ label }}
      </slot>
    </label>
    <div class="de-form-item__content">
      <slot></slot>
    </div>
    {{ innerValue }} ===== {{ itemRules }}
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue';
import { formContextKey, type FormItemProps } from './types';
import { isNil } from 'lodash-es';

const props = defineProps<FormItemProps>()
const formContext = inject(formContextKey)

const innerValue = computed(() => {
  const model = formContext?.model
  if(model && props.prop && !isNil(model[props.prop])) {
    return model[props.prop]
  } else {
    return null
  }
})

const itemRules = computed(() => {
  const rules = formContext?.rules
  if(rules && props.prop && rules[props.prop]) {
    return rules[props.prop]
  } else {
    return []
  }
})
</script>

<style scoped>

</style>
