<template>
  <Transition
    :name="transitionName"
    @after-leave="destoryComponent"
    @enter="updateHeight"
  >
    <div
      class="de-message"
      ref="messageRef"
      v-show="visible"
      role="alert"
      :class="{
        'is-close': showClose,
        [`de-message--${type}`]: type
      }"
      :style="cssStyle"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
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
  </Transition>
</template>

<script setup lang="ts">
import type { MessageProps } from './types';
import RenderVnode from '../Common/RenderVnode';
import DeIcon from '../Icon/DeIcon.vue';
import { computed, onMounted, ref } from 'vue';
import { getLastBottomOffset } from './method';
import useEventListener from '@/hooks/useEventListener';

const props = withDefaults(defineProps<MessageProps>(), {
  duration: 3000,
  type: 'info',
  offset: 20,
  transitionName: 'fade-up'
})

const visible = ref(false)
const messageRef = ref<HTMLDivElement>()
// 计算偏移高度
// 这个组件的高度
const height = ref(0)
// 上一个最下面的高度
const lastOffset = computed(() => getLastBottomOffset(props.id))
// 这个元素的top
const topOffset = computed(() => lastOffset.value + props.offset)
// 为下一个元素预留的offset，同样是它低端的bottom值
const bottomOffset = computed(() => topOffset.value + height.value)
const cssStyle = computed(() => {
  return {
    top: `${topOffset.value}px`,
    zIndex: props.zIndex
  }
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let timer: any
const startTimer = () => {
  if(props.duration === 0) return
  timer = setTimeout(() => {
    visible.value = false
  }, props.duration)
}

function clearTimer() {
  clearTimeout(timer)
}

onMounted(async() => {
  visible.value = true
  startTimer()
  // await nextTick()
  // height.value = messageRef.value!.getBoundingClientRect().height
})

function keydown(e: Event) {
  const event = e as KeyboardEvent
  if(event.code === 'Escape') {
    visible.value = false
  }
}

useEventListener(document, 'keydown', keydown)

// watch(() => visible.value, newValue => {
//   if(!newValue) {
//     props.onDestroy()
//   }
// })
function destoryComponent() {
  props.onDestroy()
}

function updateHeight() {
  height.value = messageRef.value!.getBoundingClientRect().height
}

defineExpose({
  bottomOffset,
  visible
})
</script>

<style scoped>

</style>
