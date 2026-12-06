import type { ButtonHTMLAttributes, PropType } from 'vue'
import { defineComponent, h } from 'vue'

export type UiButtonVariant = 'default' | 'primary' | 'quiet' | 'danger'

export const UiButton = defineComponent({
  name: 'UiButton',
  props: {
    type: { type: String as PropType<ButtonHTMLAttributes['type']>, default: 'button' },
    variant: { type: String as PropType<UiButtonVariant>, default: 'default' },
    disabled: Boolean,
  },
  setup(props, { slots }) {
    return () => h('button', {
      'type': props.type,
      'disabled': props.disabled,
      'class': 'synra-button',
      'data-variant': props.variant,
    }, [
      slots.leading
        ? h('span', { 'class': 'synra-button__icon', 'aria-hidden': 'true' }, slots.leading())
        : null,
      slots.default?.(),
    ])
  },
})
