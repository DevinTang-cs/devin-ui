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
import { formContextKey, type FormContext, type FormInstance, type FormItemContext, type FormProps, type FormValidateFailure } from './types';
import type { ValidateFieldsError } from 'async-validator';

const fields: FormItemContext[] = []
const addField: FormContext['addField'] = (field) => {
  fields.push(field)
}
const removeField: FormContext['removeField'] = (field) => {
  if(field.prop) {
    fields.splice(fields.indexOf(field), 1)
  }
}

const validate = async () => {
  let validattionErrors: ValidateFieldsError = {}
  console.log('fields', fields);
  for(const field of fields) {
    try {
      await field.validate('')
    } catch (e) {
      const error = e as FormValidateFailure
      validattionErrors = {
        ...validattionErrors,
        ...error.fields
      }
    }
  }
  if(Object.keys(validattionErrors).length === 0) return true
  return Promise.reject(validattionErrors)
}

const props = defineProps<FormProps>()
provide(formContextKey, {
  ...props,
  addField,
  removeField
})

defineExpose<FormInstance>({
  validate
})

</script>

<style scoped>

</style>
