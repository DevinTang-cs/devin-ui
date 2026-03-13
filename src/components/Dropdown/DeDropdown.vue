<template>
  <div class="de-dropdown">
    <DeTooltip
      :trigger="trigger"
      :placement="placement"
      :propper-options="propperOptions"
      :open-delay="openDelay"
      :close-delay="closeDelay"
      @visible-change="visibleChange"
      ref="tooltipRef"
    >
      <slot></slot>
      <template #content>
        <ul class="de-dropdown__menu">
          <template v-for="item in menuOptions" :key="item.key">
            <li
              v-if="item.divided"
              role="separator"
              class="divided-placeholder"
            />
            <li
              class="de-dropdown__item"
              :class="{ 'is-disabled': item.disabled, 'is-divided': item.divided }"
              :id="`de-dropdown-${item.key}`"
              @click="itemClick(item)"
            >
              <RenderVnode :v-node="item.label"></RenderVnode>
            </li>
          </template>
        </ul>
      </template>
    </DeTooltip>
  </div>
</template>

<script setup lang="ts">
import RenderVnode from '../Common/RenderVnode';
import DeTooltip from '../Tooltip/DeTooltip.vue';
import type { TooltipInstance } from '../Tooltip/types';
import type { DropdownEmits, DropdownProps, MenuOption } from './types';
import { ref } from 'vue';

const props = withDefaults(defineProps<DropdownProps>(), {
  hideAfterClick: true,
})
const emits = defineEmits<DropdownEmits>()
const tooltipRef = ref<TooltipInstance>()

const visibleChange = (e: boolean) => {
  emits('visible-change', e)
}

const itemClick = (e: MenuOption) => {
  if(e.disabled) {
    return
  }
  emits('select', e)
  if(props.hideAfterClick) {
    tooltipRef.value?.hide()
  }
}

defineExpose({
  show: () => tooltipRef.value?.show(),
  hide: () => tooltipRef.value?.hide(),
})
</script>

<style scoped>

</style>
