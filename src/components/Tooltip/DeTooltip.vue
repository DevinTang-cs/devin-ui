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
    <Transition :name="transition">
      <div
      class="de-tooltip__popper"
      ref="popperNode"
      v-if="isOpen"
      >
        <slot name="content">
          {{ content }}
        </slot>
        <div id="arrow" data-popper-arrow></div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, reactive, ref, watch } from 'vue';
import type { TooltipEmits, TooltipInstance, TooltipProps } from './types';
import { createPopper, type Instance } from '@popperjs/core';
import { useClickOutside } from '@/hooks/useClickOutside';
import { debounce } from 'lodash-es';
const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'bottom',
  trigger: 'hover',
  transition: 'fade',
  openDelay: 0,
  closeDelay: 0
})

const emits = defineEmits<TooltipEmits>()
const isOpen = ref(false)
// 展示tooltip的节点
const popperNode = ref<HTMLElement>()
// 触发tooltip的节点
const triggerNode = ref<HTMLElement>()
const popperContainerNode = ref<HTMLElement>()
let popperInstance: null | Instance = null
let events: Record<string, () => void> = reactive({})
let outEvents: Record<string, () => void> = reactive({})

const propperOptions = computed(() => {
  return {
    placement: props.placement,
    modifiers: [
      {
        name: 'offset',
        options: {
          offset: [0, 9],
        },
      }
    ],
    ...props.propperOptions,
  }
})

const open = () => {
  isOpen.value = true
  emits('visible-change', true)
}
const close = () => {
  isOpen.value = false
  emits('visible-change', false)
}

const openDebounce = debounce(open, props.openDelay)
const closeDebounce = debounce(close, props.closeDelay)

const openFinal = () => {
  closeDebounce.cancel()
  openDebounce()
}

const closeFinal = () => {
  openDebounce.cancel()
  closeDebounce()
}

const togglePopper = () => {
  if(isOpen.value) {
    closeFinal()
  } else {
    openFinal()
  }
}

useClickOutside(popperContainerNode, () => {
  if(props.trigger === 'click' && isOpen.value && !props.manual) {
    closeFinal()
  }
  if(isOpen.value){
    emits('click-outside', true)
  }
})

const attachEvents = () => {
  if(props.trigger === 'hover') {
    events['mouseenter'] = openFinal
    // events['mouseleave'] = close
    outEvents['mouseleave'] = closeFinal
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
      popperInstance = createPopper(triggerNode.value, popperNode.value, propperOptions.value)
    } else {
      popperInstance?.destroy()
    }
  }
}, { flush: 'post' })

onUnmounted(() => {
  popperInstance?.destroy()
})

defineExpose<TooltipInstance>({
  'show': openDebounce,
  'hide': closeDebounce
})
</script>

<style scoped>

</style>
