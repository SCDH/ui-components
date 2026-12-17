import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import { AnnotationMark } from '@/components/ui/scdh/annotations/annotation-mark'
import { AnnotationProvider } from '@/components/ui/scdh/annotations/annotation-provider'

const SCHOLZ = { value: 'scholz', label: 'Heinrich Scholz', href: '#register/scholz' }

const meta = {
  title: 'SCDH-UI/Annotations/AnnotationMark',
  component: AnnotationMark,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    category: 'person',
    entity: SCHOLZ,
    children: 'Herrn Professor Scholz'
  },
  // Marks show when their entity is switched on in the surrounding AnnotationProvider
  decorators: [
    (Story, { parameters }) => (
      <AnnotationProvider defaultValue={parameters.switchedOn ?? ['scholz']}>
        <p className="max-w-80 text-base leading-relaxed">
          Lieber <Story />, vielen Dank für Ihren Brief.
        </p>
      </AnnotationProvider>
    )
  ]
} satisfies Meta<typeof AnnotationMark>

export default meta
type Story = StoryObj<typeof meta>

/** Computed colour of a Tailwind class, read from a throwaway element */
const colourOf = (
  canvasElement: HTMLElement,
  className: string,
  property: 'color' | 'backgroundColor' | 'borderBottomColor' | 'borderLeftColor'
) => {
  const probe = document.createElement('div')
  probe.className = className
  canvasElement.append(probe)
  const colour = getComputedStyle(probe)[property]
  probe.remove()
  return colour
}

/** Waits until the colour transition of an element has finished */
const settled = (element: Element) =>
  Promise.all(element.getAnimations().map(animation => animation.finished))

/** Switched on: light background and a 2px edge below in the colour of the category */
export const On: Story = {
  play: async ({ canvasElement }) => {
    const mark = within(canvasElement).getByRole('button', { name: 'Herrn Professor Scholz' })
    const style = getComputedStyle(mark)

    await expect(style.backgroundColor).toBe(
      colourOf(canvasElement, 'bg-yellow-100', 'backgroundColor')
    )
    await expect([style.borderBottomWidth, style.borderBottomColor]).toEqual([
      '2px',
      colourOf(canvasElement, 'border-b-2 border-yellow-400', 'borderBottomColor')
    ])
    // The text keeps the size of the reading text
    await expect(style.fontSize).toBe(getComputedStyle(mark.parentElement!).fontSize)
  }
}

/** Switched off: plain text that can be neither clicked nor focused */
export const Off: Story = {
  parameters: { switchedOn: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('button')).toBeNull()

    const text = canvas.getByText('Herrn Professor Scholz')
    await expect(getComputedStyle(text).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await userEvent.tab()
    await expect(text).not.toHaveFocus()
  }
}

/** Keyboard focus: a 2px blue ring around the mark */
export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const mark = within(canvasElement).getByRole('button', { name: 'Herrn Professor Scholz' })
    await userEvent.tab()
    await settled(mark)
    const style = getComputedStyle(mark)

    await expect(mark).toHaveFocus()
    await expect([style.outlineStyle, style.outlineWidth, style.outlineColor]).toEqual([
      'solid',
      '2px',
      colourOf(canvasElement, 'text-scdh-blue-700', 'color')
    ])
  }
}

/**
 * A click (or Enter) opens a popover with the entity and the link to its register entry; Escape
 * closes it and returns to the mark
 */
export const OpensPopover: Story = {
  play: async ({ canvasElement }) => {
    const mark = within(canvasElement).getByRole('button', { name: 'Herrn Professor Scholz' })

    await userEvent.click(mark)
    const popover = await screen.findByRole('dialog', { name: 'Heinrich Scholz' })
    await settled(popover)
    await expect(within(popover).getByText('Personen')).toBeVisible()
    await expect(within(popover).getByText('Heinrich Scholz')).toBeVisible()
    await expect(
      within(popover).getByRole('link', { name: 'Link zum Registereintrag' })
    ).toHaveAttribute('href', '#register/scholz')

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(mark).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    const reopened = await screen.findByRole('dialog', { name: 'Heinrich Scholz' })
    await settled(reopened)
    await expect(reopened).toBeVisible()
  }
}

/**
 * The popover (Penpot "Popover"): a bar in the category colour beside the category (13px, grey)
 * and the name (16px), below them the link (13px, grey, underlined)
 */
export const PopoverContent: Story = {
  args: { category: 'place', entity: { value: 'scholz', label: 'Münster', href: '#register/ms' } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    const popover = await screen.findByRole('dialog', { name: 'Münster' })
    await settled(popover)

    const category = within(popover).getByText('Orte')
    const name = within(popover).getByText('Münster')
    const link = within(popover).getByRole('link', { name: 'Link zum Registereintrag' })
    const grey = colourOf(canvasElement, 'text-ulb-grey-800', 'color')
    const style = (element: Element) => getComputedStyle(element)

    // The bar runs beside category and name, 8px before them
    const entry = category.parentElement!
    await expect([style(entry).borderLeftWidth, style(entry).borderLeftColor]).toEqual([
      '2px',
      colourOf(canvasElement, 'border-l-2 border-blue-400', 'borderLeftColor')
    ])
    await expect(style(entry).paddingLeft).toBe('8px')
    await expect([style(category).fontSize, style(category).color]).toEqual(['13px', grey])
    await expect([style(name).fontSize, style(name).color]).toEqual([
      '16px',
      colourOf(canvasElement, 'text-foreground', 'color')
    ])
    await expect([style(link).fontSize, style(link).color, style(link).textDecorationLine]).toEqual(
      ['13px', grey, 'underline']
    )
  }
}
