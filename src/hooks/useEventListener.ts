import { isRef, onBeforeUnmount, onMounted, unref, watch, type Ref } from "vue"

export default function useEventListener (
  target: EventTarget | Ref<EventTarget | null>,
  event: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handler: (e: Event) => any
) {
  if(isRef(target)) {
    watch(target, (value, oldValue) => {
      oldValue?.removeEventListener(event, handler)
      value?.addEventListener(event, handler)
    })
  } else {
    onMounted(() => {
      target.addEventListener(event, handler)
    })
  }
  onBeforeUnmount(() => {
    unref(target)?.removeEventListener(event, handler)
  })
}
