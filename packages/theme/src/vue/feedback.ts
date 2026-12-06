import type { PropType } from 'vue'
import { defineComponent, h } from 'vue'

export type UiFeedbackTone = 'neutral' | 'success' | 'warning' | 'error'
export type UiAnnouncement = 'polite' | 'assertive' | 'off'

const roles = { polite: 'status', assertive: 'alert', off: undefined } as const

export const UiFeedback = defineComponent({
  name: 'UiFeedback',
  props: {
    tone: { type: String as PropType<UiFeedbackTone>, default: 'neutral' },
    announce: { type: String as PropType<UiAnnouncement>, default: 'off' },
  },
  setup(props, { slots }) {
    return () => h('div', {
      'class': 'synra-feedback',
      'role': roles[props.announce],
      'data-tone': props.tone,
    }, slots.default?.())
  },
})
