import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { AnnotationToggleGroup } from '@/components/ui/scdh/annotations/annotation-toggle-group'

const meta = {
  title: 'SCDH-UI/Annotations/AnnotationToggleGroup',
  component: AnnotationToggleGroup,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    category: 'person',
    label: 'Personen',
    entities: [
      { value: 'scholz', label: 'Heinrich Scholz', href: '#register/scholz' },
      { value: 'bernays', label: 'Paul Bernays', href: '#register/bernays' },
      { value: 'carnap', label: 'Rudolf Carnap', href: '#register/carnap' }
    ]
  }
} satisfies Meta<typeof AnnotationToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

/**
 * A bold header switch for the category above one row per entity: its switch and a small link
 * to its register entry
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Personen' })
    const header = within(group).getByRole('button', { name: 'Personen' })
    const scholz = within(group).getByRole('button', { name: 'Heinrich Scholz' })
    const bernays = within(group).getByRole('button', { name: 'Paul Bernays' })
    const link = within(group).getByRole('link', { name: 'Registereintrag: Heinrich Scholz' })

    await expect(getComputedStyle(header).fontWeight).toBe('700')
    await expect(link).toHaveAttribute('href', '#register/scholz')

    // Rows 4px apart, the link right next to the switch, 24px square with a 16px icon
    const box = (element: Element) => element.getBoundingClientRect()
    await expect(box(scholz).top - box(header).bottom).toBe(4)
    await expect(box(bernays).top - box(scholz).bottom).toBe(4)
    await expect(box(link).left - box(scholz).right).toBe(0)
    await expect([box(link).width, box(link).height]).toEqual([24, 24])
    await expect(box(link.querySelector('svg')!).width).toBe(16)
  }
}

/**
 * The header switches the whole category: on when some are off, off when all are on. It only
 * shows as on when every entity is on.
 */
export const HeaderSwitchesAll: Story = {
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Personen' })
    const button = (name: string) => within(group).getByRole('button', { name })
    const pressed = () =>
      ['Personen', 'Heinrich Scholz', 'Paul Bernays', 'Rudolf Carnap'].map(
        name => button(name).getAttribute('aria-pressed') === 'true'
      )

    await expect(pressed()).toEqual([false, false, false, false])

    // One on: the header stays off
    await userEvent.click(button('Heinrich Scholz'))
    await expect(pressed()).toEqual([false, true, false, false])

    // Header: all on
    await userEvent.click(button('Personen'))
    await expect(pressed()).toEqual([true, true, true, true])

    // One off again: the header shows off
    await userEvent.click(button('Paul Bernays'))
    await expect(pressed()).toEqual([false, true, false, true])

    // Header twice: all on, then all off
    await userEvent.click(button('Personen'))
    await expect(pressed()).toEqual([true, true, true, true])
    await userEvent.click(button('Personen'))
    await expect(pressed()).toEqual([false, false, false, false])
  }
}

/** Groups of several categories can share one selection (controlled `value`) */
function SharedSelection() {
  const [value, setValue] = React.useState<string[]>([])
  return (
    <div className="flex flex-col gap-4">
      <AnnotationToggleGroup
        category="person"
        label="Personen"
        entities={[
          { value: 'scholz', label: 'Heinrich Scholz', href: '#register/scholz' },
          { value: 'bernays', label: 'Paul Bernays', href: '#register/bernays' }
        ]}
        value={value}
        onValueChange={setValue}
      />
      <AnnotationToggleGroup
        category="place"
        label="Orte"
        entities={[{ value: 'zuerich', label: 'Zürich', href: '#register/zuerich' }]}
        value={value}
        onValueChange={setValue}
      />
      <output aria-label="Auswahl">{value.join(' ')}</output>
    </div>
  )
}

/** The header of one category leaves the others alone */
export const SharedValue: Story = {
  render: () => <SharedSelection />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const selection = canvas.getByRole('status', { name: 'Auswahl' })

    await userEvent.click(canvas.getByRole('button', { name: 'Zürich' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Personen' }))
    await expect(selection).toHaveTextContent('zuerich scholz bernays')

    await userEvent.click(canvas.getByRole('button', { name: 'Personen' }))
    await expect(selection).toHaveTextContent(/^zuerich$/)
    await expect(canvas.getByRole('button', { name: 'Orte' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  }
}
