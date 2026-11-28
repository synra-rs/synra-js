import { defineBuildConfig } from 'obuild/config'

export function defineRuntimeBuild(input: string | string[]) {
  return defineBuildConfig({
    entries: [
      {
        type: 'bundle',
        input,
        dts: false,
      },
    ],
    hooks: {
      rolldownConfig(config) {
        if (Array.isArray(config.plugins)) {
          // obuild 0.4 removes comments without mapping the edit back to the bundle.
          config.plugins = config.plugins.filter(plugin => !(
            plugin !== null && typeof plugin === 'object' && 'name' in plugin && plugin.name === 'remove-comments'
          ))
        }
      },
      rolldownOutput(output) {
        output.entryFileNames = '[name].js'
        output.sourcemap = true
      },
    },
  })
}
