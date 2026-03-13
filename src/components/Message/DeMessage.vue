<template>
  <div
    class="de-message"
    v-show="visible"
    role="alert"
    :class="{
      'is-close': showClose,
      [`de-message--${type}`]: type
    }"
  >
    <div class="de-message__content">
      <slot>
        <RenderVnode v-if="message" :v-node="message"></RenderVnode>
      </slot>
    </div>
    <div class="de-message__close" v-if="showClose">
      <DeIcon icon="xmark" @click.stop="visible = false" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MessageProps } from './types';
import RenderVnode from '../Common/RenderVnode';
import DeIcon from '../Icon/DeIcon.vue';
import { onMounted, ref, watch } from 'vue';

const props = withDefaults(defineProps<MessageProps>(), {
  duration: 3000,
  type: 'info',
})

const visible = ref(false)

const startTimer = () => {
  if(props.duration === 0) return
  setTimeout(() => {
    visible.value = false
  }, props.duration)
}

onMounted(() => {
  visible.value = true
  startTimer()
})

watch(() => visible.value, newValue => {
  if(!newValue) {
    props.onDestroy()
  }
})
</script>

<style scoped>
.de-message {
  width: max-content;
  position: fixed;
  left: 50%;
  top: 20px;
  transform: translateX(-50%);
  border: 1px solid blue;
}
</style>
