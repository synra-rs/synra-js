import type { Slots, VNode } from 'vue'
import { defineComponent, h, useId } from 'vue'

function heading(
  level: 'h1' | 'h2',
  id: string,
  title: string,
  description: string | undefined,
  actions: Slots['actions'],
): VNode {
  return h('header', { class: 'synra-heading' }, [
    h('div', { class: 'synra-heading__copy' }, [
      h(level, {
        id,
        class: level === 'h1'
          ? 'synra-page__title'
          : 'synra-section__title',
      }, title),
      description != null && description !== ''
        ? h('p', { class: 'synra-heading__description' }, description)
        : null,
    ]),
    actions
      ? h('div', { class: 'synra-actions' }, actions())
      : null,
  ])
}

export const UiPage = defineComponent({
  name: 'UiPage',
  props: {
    title: { type: String, required: true },
    description: String,
  },
  setup(props, { slots }) {
    const titleId = useId()
    return () => h('main', { 'class': 'synra-page', 'aria-labelledby': titleId }, [
      heading('h1', titleId, props.title, props.description, slots.actions),
      slots.default?.(),
    ])
  },
})

export const UiSection = defineComponent({
  name: 'UiSection',
  props: {
    title: String,
    description: String,
  },
  setup(props, { slots }) {
    const titleId = useId()
    return () => {
      const title = props.title ?? ''
      return h('section', {
        'class': 'synra-section',
        'aria-labelledby': title ? titleId : undefined,
      }, [
        title
          ? heading('h2', titleId, title, props.description, slots.actions)
          : slots.actions && h('div', { class: 'synra-actions' }, slots.actions()),
        slots.default?.(),
      ])
    }
  },
})
