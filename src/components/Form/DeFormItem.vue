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
  </div>
</template>

<script setup lang="ts">
import type { FormItemProps } from './types';

const props = defineProps<FormItemProps>()
</script>

<style scoped>

</style>
