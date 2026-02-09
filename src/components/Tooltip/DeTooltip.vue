<template>
  <div
    class="de-tooltip"
    v-on="outEvents"
  >
    <div
      class="de-tooltip__trigger"
      ref="triggerNode"
      v-on="events"
    >
      <slot />
    </div>
    <div
      class="de-tooltip__popper"
      ref="popperNode"
      v-if="isOpen"
    >
      <slot name="content">
        {{ content }}
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import type { TooltipEmits, TooltipProps } from './types';
import { createPopper, type Instance } from '@popperjs/core';
const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'bottom',
  trigger: 'hover',
})

const emits = defineEmits<TooltipEmits>()
const isOpen = ref(false)
// 展示tooltip的节点
const popperNode = ref<HTMLElement>()
// 触发tooltip的节点
const triggerNode = ref<HTMLElement>()
let popperInstance: null | Instance = null
let events: Record<string, any> = reactive({})
let outEvents: Record<string, any> = reactive({})
const togglePopper = () => {
  isOpen.value = !isOpen.value
  emits('visible-change', isOpen.value)
}

const open = () => {
  isOpen.value = true
  emits('visible-change', true)
}
const close = () => {
  isOpen.value = false
  emits('visible-change', false)
}

const attachEvents = () => {
  if(props.trigger === 'hover') {
    events['mouseenter'] = open
    // events['mouseleave'] = close
    outEvents['mouseleave'] = close
  } else if(props.trigger === 'click') {
    events['click'] = togglePopper
  }
}
attachEvents()
watch(() => props.trigger, (newTrigger, oldTrigger) => {
  if(newTrigger !== oldTrigger) {
    events = {}
    outEvents = {}
    attachEvents()
  }
})
watch(isOpen, newValue => {
  if(newValue) {
    if(triggerNode.value && popperNode.value) {
      popperInstance = createPopper(triggerNode.value, popperNode.value, {
        placement: props.placement
      })
    } else {
      popperInstance?.destroy()
    }
  }
}, { flush: 'post' })
</script>

<style scoped>

</style>
