<template>
  <form
    class="de-form"
  >
    <slot></slot>
  </form>
</template>

<script setup lang="ts">
import { provide } from 'vue';
import { formContextKey, type FormProps } from './types';

const props = defineProps<FormProps>()
provide(formContextKey, props)

</script>

<style scoped>

</style>
