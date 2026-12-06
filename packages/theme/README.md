# Synra 界面组件

在页面入口引入一次 `@synra/theme/ui.css`。样式跟随系统明暗模式，支持高对比度、减少动态效果和触屏尺寸。原生按钮和表单控件可独立使用，Vue 项目也可以引入 `@synra/theme/vue`。Vue 入口使用应用已有的 Vue 3.5。

嵌入宿主的页面可在 `<html>` 上设置 `data-theme="light"` 或 `data-theme="dark"`，让页面与宿主实际使用的外观一致。

```vue
<script setup lang="ts">
import type { UiDeviceOption } from '@synra/theme/vue'
import { UiButton, UiDevicePicker, UiFeedback, UiPage, UiSection } from '@synra/theme/vue'
import { ref } from 'vue'
import '@synra/theme/ui.css'

defineProps<{
  devices: readonly UiDeviceOption[]
  loading: boolean
  error: string
}>()

const emit = defineEmits<{
  refresh: []
  connect: [deviceId: string]
}>()

const deviceId = ref('')
</script>

<template>
  <UiPage title="设备连接">
    <UiSection title="已配对设备">
      <UiDevicePicker
        v-model="deviceId"
        :devices="devices"
        :busy="loading"
        @refresh="emit('refresh')"
      />
      <UiFeedback v-if="error" tone="error" announce="assertive">
        {{ error }}
      </UiFeedback>
      <div class="synra-actions">
        <UiButton
          variant="primary"
          :disabled="!devices.some(device => device.deviceId === deviceId && device.online)"
          @click="emit('connect', deviceId)"
        >
          连接
        </UiButton>
      </div>
    </UiSection>
  </UiPage>
</template>
```

- `UiPage` 提供主内容和一级标题，`UiSection` 支持可选的二级标题。两者都支持 `actions` 插槽。
- `UiButton` 支持 `primary`、`quiet`、`danger` 变体和可选的 `leading` 图标插槽。仅显示图标时，提供 `aria-label` 并加上 `synra-icon-button`。
- `UiDevicePicker` 使用系统下拉控件。默认标记并禁选离线项，可通过 `allow-offline` 开放选择。设备身份、列表刷新和操作授权由调用方管理。
- `UiFeedback` 支持 `neutral`、`success`、`warning`、`error`。用 `announce` 指定状态播报方式。持续更新的非紧急状态应保留同一个 live region 节点。

HTML 中，可直接使用 `synra-button` 与 `data-variant`、`synra-input`、`synra-switch`、`synra-feedback` 或 `synra-pill` 与 `data-tone`。开关用原生复选框并指定 `role="switch"`，字段与开关都需要关联可见标签。用 `synra-section`、`synra-list`、`synra-row` 和 `synra-actions` 组织页面。

`synra-list` 提供响应式横向内边距。容器已提供间距时，可叠加 `synra-list--flush`。元数据列表可叠加 `synra-list--inset` 增加纵向内边距。

迁移中的页面可以在现有工具类样式后引入 `ui.css`。新页面只需 `ui.css`，亦可继续使用 `--synra-screen`、`--synra-surface`、`--synra-ink`、`--synra-ink-dim` 等语义变量。主色填充使用 `--synra-primary`，其上的文字使用 `--synra-on-primary`。
