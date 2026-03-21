<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import DeButton from './components/Button/DeButton.vue';
import type { ButtonInstance } from './components/Button/types';
import DeCollapse from './components/Collapse/DeCollapse.vue';
import DeCollapseItem from './components/Collapse/DeCollapseItem.vue';
import DeIcon from './components/Icon/DeIcon.vue';
import DeTooltip from './components/Tooltip/DeTooltip.vue';
import type { TooltipInstance } from './components/Tooltip/types';
import DeDropdown from './components/Dropdown/DeDropdown.vue';
import type { MenuOption } from './components/Dropdown/types';
// import DeMessage from './components/Message/DeMessage.vue';
import { createMessage } from './components/Message/method';
import DeInput from './components/Input/DeInput.vue';
import DeSwitch from './components/Switch/DeSwitch.vue';
import DeSelect from './components/Select/DeSelect.vue';
import DeForm from './components/Form/DeForm.vue';
import DeFormItem from './components/Form/DeFormItem.vue';
const buttonRef = ref<ButtonInstance | null>(null);
const openedValue = ref(['a'])
const tooltipRef = ref<TooltipInstance | null>(null)
const open = () => {
  tooltipRef.value?.show()
}
const close = () => {
  tooltipRef.value?.hide()
}
onMounted(() => {
  console.log(buttonRef.value?.ref);
  createMessage({
    message: 'fuck world',
    type: 'success',
    duration: 0,
    showClose: true
  })
  createMessage({
    message: 'hello world',
    type: 'warning',
    duration: 0,
    showClose: true
  })
  createMessage({
    message: 'hello world',
    type: 'info',
    duration: 3000,
    showClose: true
  })
})

const options: MenuOption[] = [
  {
    label: '选项一',
    key: 'a'
  },
  {
    label: '选项二',
    key: 'b'
  },
  {
    label: '选项三',
    key: 'c',
    divided: true
  },
  {
    label: '选项四',
    key: 'd',
    disabled: true
  },
  {
    label: '选项五',
    key: 'e'
  }
]

const inputValue = ref('')
const value1 = ref('a')
const value2 = ref('')
const value3 = ref('')
const value4 = ref('')

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handleFetch = (query: any) => {
  if(!query) return Promise.resolve([])
  return fetch(`https://api.github.com/search/repositories?q=${query}`)
  .then(res => res.json())
  .then(res => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return res.items.slice(0, 10).map((item: any) => ({
      label: item.name,
      value: item.node_id
    }))
  })
}

const model = reactive({
  email: '123',
  password: '1234',
  test: '123455'
})
const rules = reactive({
  email: [
    {
      type: 'string' as const,
      required: true,
      trigger: 'blur'
    }
  ],
  password: [
    {
      required: true,
      type: 'string' as const,
      trigger: 'blur',
      min: 3,
      max: 5
    }
  ],
  test: [
    {
      required: true,
      type: 'string' as const,
      trigger: 'blur',
      min: 3,
      max: 5
    }
  ]
})

const formRef = ref()
const validate = async () => {
  try {
    await formRef.value?.validate()
    console.log('ok');
  } catch (error) {
    console.log('no', error);
  }
}

const reset = () => {
  formRef.value?.resetFields()
}

</script>

<template>
  <section>
    <div class="row">
      <DeButton ref="buttonRef">Default</DeButton>
      <DeButton type="primary">Primary</DeButton>
      <DeButton type="success">Success</DeButton>
      <DeButton type="warning">Warning</DeButton>
      <DeButton type="danger">Danger</DeButton>
      <DeButton type="info">Info</DeButton>
    </div>
  </section>

  <section>
    <div class="row">
      <DeButton plain>Default</DeButton>
      <DeButton type="primary" plain>Primary</DeButton>
      <DeButton type="success" plain>Success</DeButton>
      <DeButton type="warning" plain>Warning</DeButton>
      <DeButton type="danger" plain>Danger</DeButton>
      <DeButton type="info" plain>Info</DeButton>
    </div>
  </section>

  <section>
    <div class="row">
      <DeButton round>Round Button</DeButton>
      <DeButton type="primary" round>Primary Round</DeButton>
      <DeButton type="success" circle>√</DeButton>
      <DeButton type="danger" circle>X</DeButton>
      <DeButton type="info" circle>i</DeButton>
    </div>
  </section>

  <section>
    <div class="row">
      <DeButton size="large">Large</DeButton>
      <DeButton>Default</DeButton>
      <DeButton size="small">Small</DeButton>
    </div>
  </section>

  <section>
    <div class="row">
      <DeButton disabled>Disabled Default</DeButton>
      <DeButton type="primary" disabled>Disabled Primary</DeButton>
      <DeButton type="success" plain disabled>Disabled Plain Success</DeButton>
    </div>
  </section>

  <section>
    <div class="row">
      <DeButton loading>Loading Default</DeButton>
      <DeButton type="primary" icon="arrow-up">Primary</DeButton>
      <DeButton type="success" plain disabled>Disabled Plain Success</DeButton>
    </div>
  </section>

  <DeCollapse v-model="openedValue" @change="(e) => console.log(e)" accordion>
    <DeCollapseItem name="a" title="Title A">
      <h1>headline title</h1>
      <div> this is content a aaa </div>
    </DeCollapseItem>
    <DeCollapseItem name="b" title="Title B">
      <div> this is bbbbb test </div>
    </DeCollapseItem>
    <DeCollapseItem name="c" title="Disabled Title" disabled>
      <div> this is cccc test </div>
    </DeCollapseItem>
    <!-- {{ openedValue }} -->
  </DeCollapse>

  <DeIcon icon="fa-solid fa-user-secret" />
  <DeIcon icon="arrow-up" size="2xl" spin />
  <DeIcon icon="arrow-up" size="2xl" type="danger" />
  <DeIcon icon="arrow-left" size="2xl" type="warning" />
  <DeIcon icon="arrow-right" size="2xl" type="info" />
  <DeIcon icon="arrow-right" size="2xl" type="info" color="orange" />

  <DeTooltip trigger="click">
    <div style="width: 100px; height: 100px; background: red;"></div>
    <template #content>
      click
    </template>
  </DeTooltip>
  <DeTooltip trigger="click" manual ref="tooltipRef">
    <div style="width: 100px; height: 100px; background: pink;"></div>
    <template #content>
      manual
    </template>
  </DeTooltip>
  <DeTooltip trigger="hover" :open-delay="1000" :close-delay="1000">
    <div style="width: 100px; height: 100px; background: blue;"></div>
    <template #content>
      hover
    </template>
  </DeTooltip>
  <DeButton type="danger" @click="open">点击显示tooltip</DeButton>
  <DeButton type="info" @click="close">点击消失tooltip</DeButton>

  <div>
    <DeDropdown :menu-options="options" trigger="click" placement="right">
      <div style="width: 100px; height: 100px; background: red;"></div>
    </DeDropdown>
  </div>

  <DeInput
    type="text"
    v-model="inputValue"
    clearable
  />
  <DeInput
    type="password"
    v-model="inputValue"
    show-password
  />

  <DeInput
    v-model="value1"
    placeholder="前缀和后缀"
    clearable
  >
    <template #prefix>💰</template>
    <template #suffix>USD</template>
  </DeInput>

  <!-- 2️⃣ prepend 和 append -->
  <DeInput
    v-model="value2"
    placeholder="prepend / append"
    clearable
  >
    <template #prepend>http://</template>
    <template #append>.com</template>
  </DeInput>

  <!-- 3️⃣ 前缀 + 清空按钮 -->
  <DeInput
    v-model="value3"
    placeholder="前缀 + clear"
    clearable
  >
    <template #prefix>🔑</template>
  </DeInput>

  <!-- 4️⃣ 密码 + 后缀切换可见 -->
  <DeInput
    v-model="value4"
    type="password"
    placeholder="密码输入"
    show-password
  >
    <template #suffix>安全</template>
  </DeInput>

  <!-- 输出值方便测试 -->
  <div>
    <p>value1: {{ value1 }}</p>
    <p>value2: {{ value2 }}</p>
    <p>value3: {{ value3 }}</p>
    <p>value4: {{ value4 }}</p>
  </div>

  <DeSwitch :model-value="true" active-text="on" inactive-text="off"></DeSwitch>
  <DeSelect
    v-model="value1"
    :options="[
      { label: '选项一', value: 'a' },
      { label: '选项二', value: 'b' },
      { label: '选项三', value: 'c' },
      { label: '选项四', value: 'd', disabled: true },
    ]"
    clearable
  >
  </DeSelect>
  <DeSelect
    v-model="value2"
    :options="[
      { label: '选项一', value: 'a' },
      { label: '选项二', value: 'b' },
      { label: '选项三', value: 'c' },
      { label: '选项四', value: 'd', disabled: true },
    ]"
    filterable
    placeholder="123"
    @change="(val) => console.log(val)"
  >
  </DeSelect>
  <DeSelect
    v-model="value3"
    remote
    filterable
    :remote-method="handleFetch"
  >
  </DeSelect>

  <div>
    <DeForm :model="model" :rules="rules" ref="formRef">
      <DeFormItem label="the email" prop="email">
        <DeInput placeholder="请输入内容" v-model="model.email" />
      </DeFormItem>
      <DeFormItem label="the password" prop="password">
        <template #label="{ label }">
          <DeButton>{{ label }}</DeButton>
        </template>
        <DeInput placeholder="请输入内容" v-model="model.password" type="password"/>
      </DeFormItem>
      <DeFormItem label="test" prop="test">
        <template #default="{ validate }">
          <input type="text" v-model="model.test" @blur="validate('change')"/>
        </template>
        <!-- <DeInput placeholder="请输入内容" v-model="model.test"/> -->
      </DeFormItem>
      <DeButton type="primary" @click="validate">submit</DeButton>
      <DeButton @click.prevent="reset">reset</DeButton>
    </DeForm>
    <p>
      model:
      <span>{{ model }}</span>
    </p>
  </div>
</template>


<style scoped>

</style>
