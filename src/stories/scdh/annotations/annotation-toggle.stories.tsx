import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { AnnotationToggle } from '@/components/ui/scdh/annotations/annotation-toggle'

const meta = {
  title: 'SCDH-UI/Annotations/AnnotationToggle',
  component: AnnotationToggle,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    category: 'person',
    children: 'Heinrich Scholz'
  }
} satisfies Meta<typeof AnnotationToggle>

export default meta
type Story = StoryObj<typeof meta>

/** Computed colour of a Tailwind class, read from a throwaway element */
const colourOf = (
  canvasElement: HTMLElement,
  className: string,
  property: 'color' | 'backgroundColor' | 'borderLeftColor'
) => {
  const probe = document.createElement('div')
  probe.className = className
  canvasElement.append(probe)
  const colour = getComputedStyle(probe)[property]
  probe.remove()
  return colour
}

const toggleIn = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Heinrich Scholz' })

/** Waits until the colour transition of an element has finished */
const settled = (element: Element) =>
  Promise.all(element.getAnimations().map(animation => animation.finished))

/** Off: light grey row with a grey bar on the left, 24px high, name not underlined */
export const Off: Story = {
  play: async ({ canvasElement }) => {
    const toggle = toggleIn(canvasElement)
    const style = getComputedStyle(toggle)

    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await expect(toggle.getBoundingClientRect().height).toBe(24)
    await expect(style.backgroundColor).toBe(
      colourOf(canvasElement, 'bg-ulb-grey-050', 'backgroundColor')
    )
    await expect([style.borderLeftWidth, style.borderLeftColor]).toEqual([
      '2px',
      colourOf(canvasElement, 'border-l-2 border-ulb-grey-200', 'borderLeftColor')
    ])
    // The name starts 8px after the bar and keeps 8px to the right edge
    await expect([style.paddingLeft, style.paddingRight]).toEqual(['8px', '8px'])
    await expect([style.fontSize, style.fontWeight, style.textDecorationLine]).toEqual([
      '13px',
      '400',
      'none'
    ])
    await expect(style.color).toBe(colourOf(canvasElement, 'text-foreground', 'color'))
  }
}

/** On: a click switches it on; darker row and a bar in the colour of the category */
export const On: Story = {
  play: async ({ canvasElement }) => {
    const toggle = toggleIn(canvasElement)
    await userEvent.click(toggle)
    await settled(toggle)
    const style = getComputedStyle(toggle)

    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(style.backgroundColor).toBe(
      colourOf(canvasElement, 'bg-ulb-grey-100', 'backgroundColor')
    )
    await expect(style.borderLeftColor).toBe(
      colourOf(canvasElement, 'border-l-2 border-yellow-400', 'borderLeftColor')
    )
  }
}

/** Each category brings its own bar colour: persons yellow, places blue, organisations pink */
export const Categories: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-2">
      <AnnotationToggle category="person" defaultPressed>
        Heinrich Scholz
      </AnnotationToggle>
      <AnnotationToggle category="place" defaultPressed>
        Münster
      </AnnotationToggle>
      <AnnotationToggle category="organisation" defaultPressed>
        Universität Münster
      </AnnotationToggle>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const bar = (name: string) =>
      getComputedStyle(within(canvasElement).getByRole('button', { name })).borderLeftColor
    const colour = (className: string) =>
      colourOf(canvasElement, `border-l-2 ${className}`, 'borderLeftColor')

    await expect(bar('Heinrich Scholz')).toBe(colour('border-yellow-400'))
    await expect(bar('Münster')).toBe(colour('border-blue-400'))
    await expect(bar('Universität Münster')).toBe(colour('border-pink-400'))
  }
}

/** Keyboard focus adds a blue inner ring; the bar keeps showing whether the toggle is on */
export const Focus: Story = {
  args: { defaultPressed: true },
  play: async ({ canvasElement }) => {
    const toggle = toggleIn(canvasElement)
    await userEvent.tab()
    const style = getComputedStyle(toggle)

    await expect(toggle).toHaveFocus()
    const blue = colourOf(canvasElement, 'text-scdh-blue-700', 'color')
    await expect(style.boxShadow).toContain(`${blue} 0px 0px 0px 2px inset`)
    await expect(style.borderLeftColor).toBe(
      colourOf(canvasElement, 'border-l-2 border-yellow-400', 'borderLeftColor')
    )
  }
}

/** Disabled: half transparent, clicks change nothing */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const toggle = toggleIn(canvasElement)
    await userEvent.click(toggle, { pointerEventsCheck: 0 })

    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await expect(getComputedStyle(toggle).opacity).toBe('0.5')
  }
}

/** Header Toggle: switches a whole category; the same row with a bold label */
export const Header: Story = {
  args: { variant: 'header', children: 'Personen' },
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Personen' })
    const style = getComputedStyle(toggle)

    await expect([style.fontSize, style.fontWeight]).toEqual(['13px', '700'])
    await expect(toggle.getBoundingClientRect().height).toBe(24)
  }
}
