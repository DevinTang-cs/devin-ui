<template>
  <div
    class="de-tooltip"
    v-on="outEvents"
    ref="popperContainerNode"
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
import { onUnmounted, reactive, ref, watch } from 'vue';
import type { TooltipEmits, TooltipInstance, TooltipProps } from './types';
import { createPopper, type Instance } from '@popperjs/core';
import { useClickOutside } from '@/hooks/useClickOutside';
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
const popperContainerNode = ref<HTMLElement>()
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

useClickOutside(popperContainerNode, () => {
  if(props.trigger === 'click' && isOpen.value && !props.manual) {
    close()
  }
})

const attachEvents = () => {
  if(props.trigger === 'hover') {
    events['mouseenter'] = open
    // events['mouseleave'] = close
    outEvents['mouseleave'] = close
  } else if(props.trigger === 'click') {
    events['click'] = togglePopper
  }
}
if(!props.manual) {
  attachEvents()
}
// attachEvents()
watch(() => props.manual, isManual => {
  if(isManual) {
    events = {}
    outEvents = {}
  } else {
    attachEvents()
  }
})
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

onUnmounted(() => {
  popperInstance?.destroy()
})

defineExpose<TooltipInstance>({
  'show': open,
  'hide': close
})
</script>

<style scoped>

</style>
