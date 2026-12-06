import { defineRuntimeBuild } from '../../scripts/runtime-build'

export default defineRuntimeBuild([
  './src/index.ts',
  './src/antd/index.ts',
  './src/css.ts',
  './src/unocss/index.ts',
  './src/vitepress/index.ts',
  './src/vue/index.ts',
])
