import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Button from './Button.vue'

describe('Button', () => {
  it('renders slot content', () => {
    const wrapper = mount(Button, { slots: { default: 'Click me' } })
    expect(wrapper.text()).toContain('Click me')
  })

  it('emits click event', async () => {
    const wrapper = mount(Button, { slots: { default: 'Click' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(Button, { props: { disabled: true }, slots: { default: 'Click' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('does not emit click when loading', async () => {
    const wrapper = mount(Button, { props: { loading: true }, slots: { default: 'Click' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('renders as disabled button element', () => {
    const wrapper = mount(Button, { props: { disabled: true }, slots: { default: 'Click' } })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('applies block style', () => {
    const wrapper = mount(Button, { props: { block: true }, slots: { default: 'Click' } })
    expect(wrapper.classes().some((c) => c.includes('block'))).toBe(true)
  })

  it('renders with different types', () => {
    const wrapper = mount(Button, { props: { type: 'submit' }, slots: { default: 'Submit' } })
    expect(wrapper.attributes('type')).toBe('submit')
  })
})
