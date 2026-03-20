<template>
  <form
    class="de-form"
  >
    <slot></slot>
  </form>
</template>

<script setup lang="ts">
import type { FormProps } from './types';

const props = defineProps<FormProps>()

</script>

<style scoped>

</style>
