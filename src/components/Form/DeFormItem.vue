<template>
  <div
    class="de-form-item"
    :class="{
      'is-error': validateStatus.state === 'error',
      'is-success': validateStatus.state === 'success',
      'is-loading': validateStatus.loading,
      // 'is-required': isRequired
    }"
  >
    <label class="de-form-item__label">
      <slot name="label" :label="label">
        {{ label }}
      </slot>
    </label>
    <div class="de-form-item__content">
      <slot :validate="validate"></slot>
      <div class="de-form-item__error-msg" v-if="validateStatus.state === 'error'">
        {{ validateStatus.errorMsg }}
      </div>
    </div>
    {{ innerValue }} ===== {{ itemRules }}
    <button @click.prevent="validate">validate</button>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, provide, reactive } from 'vue';
import { formContextKey, formItemContextKey, type FormItemContext, type FormItemProps, type FormValidateFailure } from './types';
import { isNil } from 'lodash-es';
import Schema from 'async-validator';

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

const validateStatus = reactive({
  state: 'init',
  errorMsg: '',
  loading: false,
})

const validate = () => {
  const modelName = props.prop
  if(modelName) {
    const validator = new Schema({
      [modelName]: itemRules.value!
    })
    validateStatus.loading = true
    validator.validate({ [modelName]: innerValue.value })
    .then(() => {
      validateStatus.state = 'success'
    })
    .catch((error: FormValidateFailure) => {
      const { errors } = error
      validateStatus.state = 'error'
      validateStatus.errorMsg = (errors && errors.length > 0) ? errors[0]?.message || '' : ''
      console.log('error', error.errors, error.fields)
    })
    .finally(() => {
      validateStatus.loading = false
    })
  }
}

const context: FormItemContext = {
  validate
}

provide(formItemContextKey, context)



</script>

<style scoped>

</style>
