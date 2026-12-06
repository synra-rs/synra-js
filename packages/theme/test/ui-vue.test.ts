import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { UiButton, UiDevicePicker, UiFeedback, UiPage, UiSection } from '../src/vue'

describe('native Vue controls', () => {
  it('uses labeled landmarks and a button that does not submit by default', async () => {
    const page = createSSRApp({
      render: () => h(UiPage, { title: 'Plug-in' }, {
        default: () => h(UiSection, { title: 'Send a file' }, {
          default: () => h(UiButton, { variant: 'primary' }, {
            default: () => 'Choose File',
          }),
        }),
      }),
    })
    const markup = await renderToString(page)

    expect(markup).toMatch(/<main [^>]*aria-labelledby="([^"]+)"[^>]*>.*<h1 id="\1"[^>]*>Plug-in<\/h1>/)
    expect(markup).toMatch(/<section [^>]*aria-labelledby="([^"]+)"[^>]*>.*<h2 id="\1"[^>]*>Send a file<\/h2>/)
    expect(markup).toContain('<button type="button" class="synra-button" data-variant="primary">')
  })

  it('labels offline options and keeps the refresh action focusable during updates', async () => {
    const markup = await renderToString(createSSRApp(UiDevicePicker, {
      id: 'laptop',
      label: 'Target Computer',
      offlineLabel: 'Offline',
      busyLabel: 'Reading computers…',
      busy: true,
      devices: [
        { deviceId: 'office', displayName: 'Office', online: false },
      ],
    }))

    expect(markup).toMatch(/<label [^>]*for="laptop">Target Computer<\/label>/)
    expect(markup).toMatch(/<select id="laptop"/)
    expect(markup).toContain('<option value="office" disabled>Office · Offline</option>')
    expect(markup).toMatch(/<button (?:(?!\sdisabled)[^>])*aria-disabled="true" aria-busy="true"/)
    expect(markup).toContain('role="status">Reading computers…')
  })

  it('gives assertive feedback an alert role', async () => {
    const page = createSSRApp({
      render: () => h(UiFeedback, { tone: 'error', announce: 'assertive' }, {
        default: () => 'Try again.',
      }),
    })
    expect(await renderToString(page)).toContain('role="alert" data-tone="error">Try again.')
  })
})
