<template>
  <form
    class="de-form"
  >
    <slot></slot>
    <button @click.prevent="validate">提交</button>
  </form>
</template>

<script setup lang="ts">
import { provide } from 'vue';
import { formContextKey, type FormContext, type FormItemContext, type FormProps } from './types';

const fields: FormItemContext[] = []
const addField: FormContext['addField'] = (field) => {
  fields.push(field)
}
const removeField: FormContext['removeField'] = (field) => {
  if(field.prop) {
    fields.splice(fields.indexOf(field), 1)
  }
}

const validate = () => {
  console.log('fields', fields);
}

const props = defineProps<FormProps>()
provide(formContextKey, {
  ...props,
  addField,
  removeField
})

</script>

<style scoped>

</style>
