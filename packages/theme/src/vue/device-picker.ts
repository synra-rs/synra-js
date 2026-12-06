import type { PropType } from 'vue'
import { defineComponent, h, useId } from 'vue'
import { UiButton } from './button.js'

export interface UiDeviceOption {
  readonly deviceId: string
  readonly displayName: string
  readonly online: boolean
}

export const UiDevicePicker = defineComponent({
  name: 'UiDevicePicker',
  props: {
    modelValue: { type: String, default: '' },
    devices: { type: Array as PropType<readonly UiDeviceOption[]>, required: true },
    label: { type: String, default: '目标电脑' },
    placeholder: { type: String, default: '选择电脑' },
    offlineLabel: { type: String, default: '离线' },
    refreshLabel: { type: String, default: '刷新' },
    busyLabel: { type: String, default: '正在读取电脑…' },
    deviceLabel: Function as PropType<(device: UiDeviceOption) => string>,
    busy: Boolean,
    disabled: Boolean,
    allowOffline: Boolean,
    id: String,
    refreshTestId: String,
  },
  emits: {
    'update:modelValue': (value: string) => typeof value === 'string',
    'refresh': () => true,
  },
  setup(props, { emit }) {
    const defaultId = useId()
    return () => {
      const id = props.id ?? defaultId
      return h('div', { class: 'synra-device-picker' }, [
        h('label', { class: 'synra-device-picker__label', for: id }, props.label),
        h('div', { class: 'synra-device-picker__controls' }, [
          h('select', {
            id,
            class: 'synra-input',
            value: props.modelValue,
            disabled: props.disabled || props.devices.length === 0,
            onChange: (event: Event) => emit('update:modelValue', (event.target as HTMLSelectElement).value),
          }, [
            h('option', { value: '' }, props.placeholder),
            ...props.devices.map((device) => {
              const name = props.deviceLabel?.(device) ?? device.displayName
              return h('option', {
                key: device.deviceId,
                value: device.deviceId,
                disabled: !device.online && !props.allowOffline,
              }, device.online
                ? name
                : `${name} · ${props.offlineLabel}`)
            }),
          ]),
          h(UiButton, {
            'disabled': props.disabled,
            'data-testid': props.refreshTestId,
            'aria-disabled': props.busy ? 'true' : undefined,
            'aria-busy': props.busy ? 'true' : undefined,
            'onClick': () => {
              if (!props.busy && !props.disabled)
                emit('refresh')
            },
          }, {
            default: () => props.refreshLabel,
          }),
        ]),
        h('span', { class: 'synra-visually-hidden', role: 'status' }, props.busy ? props.busyLabel : ''),
      ])
    }
  },
})
