import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

const meta = {
  title: 'SCDH-UI/Accordion',
  component: Accordion,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Sections that open and close. The whole header is the button; the chevron only shows ' +
          'the state. `layout="split"` shares the available height between the open sections ' +
          '(e.g. "Metadaten" and "Entitäten" in one column); `muted` gives the content a grey ' +
          'background.'
      }
    }
  },
  tags: ['autodocs']
} satisfies Meta<typeof Accordion>

export default meta
// The stories render their own markup, so they take no args
type Story = StoryObj

const Facts = ({ rows }: { rows: [string, string][] }) => (
  <dl className="flex flex-col gap-3 text-md">
    {rows.map(([term, value]) => (
      <div key={term}>
        <dt className="font-bold">{term}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
)

const METADATA: [string, string][] = [
  ['Absender', 'Paul Bernays'],
  ['Absendeort', 'Zürich'],
  ['Datum', '07.11.1942'],
  ['Empfänger', 'Heinrich Scholz']
]

const ENTITIES: [string, string][] = Array.from({ length: 12 }, (_, i) => [
  `Eintrag ${i + 1}`,
  `Wert ${i + 1}`
])

const GREY_050 = 'rgb(247, 247, 247)'

// ---------------------------------------------------------------------------
// Standard: each section as high as its content
// ---------------------------------------------------------------------------

const standard = (muted?: boolean) => (
  <div className="w-[240px]">
    <Accordion type="multiple" defaultValue={['item-2']} muted={muted}>
      <AccordionItem value="item-1">
        <AccordionTrigger>Item 1</AccordionTrigger>
        <AccordionContent>
          <Facts rows={METADATA} />
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Item 2</AccordionTrigger>
        <AccordionContent>
          <Facts rows={METADATA} />
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Item 3</AccordionTrigger>
        <AccordionContent>
          <Facts rows={METADATA} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
)

/** Each section is as high as its content. The whole header opens and closes it. */
export const Default: Story = {
  render: () => standard(),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = canvas.getByRole('button', { name: 'Item 1' })
    const second = canvas.getByRole('button', { name: 'Item 2' })

    // Header: 60px, title flush with the edge
    await expect(first.getBoundingClientRect().height).toBe(60)
    await expect(getComputedStyle(first).paddingLeft).toBe('0px')
    // The whole header is clickable: hand cursor (no hover fill, like the Facet header)
    await expect(getComputedStyle(first).cursor).toBe('pointer')

    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('region', { name: 'Item 2' })).toBeVisible()
    // No grey background unless asked for
    await expect(
      getComputedStyle(canvas.getByRole('region', { name: 'Item 2' })).backgroundColor
    ).toBe('rgba(0, 0, 0, 0)')

    await userEvent.click(first)
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(await canvas.findByRole('region', { name: 'Item 1' })).toBeVisible()

    await userEvent.click(second)
    await expect(second).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'Item 2' })).toBeNull())
  }
}

/** `muted`: the open content sits on a grey background. */
export const Muted: Story = {
  render: () => standard(true),
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', { name: 'Item 2' })
    await expect(getComputedStyle(region).backgroundColor).toBe(GREY_050)
  }
}

// ---------------------------------------------------------------------------
// Split: the open sections share the height
// ---------------------------------------------------------------------------

/**
 * `layout="split"` fills its container. Open sections share the height and scroll on their own;
 * a closed one shrinks to its header. One section always stays open: closing the last open one
 * opens the others instead. `defaultValue` (or `value`) names the sections that start open.
 */
export const Split: Story = {
  render: () => (
    <div data-testid="frame" className="h-[500px] w-[240px] border border-ulb-grey-300">
      <Accordion layout="split" muted defaultValue={['metadata', 'entities']}>
        <AccordionItem value="metadata">
          <AccordionTrigger>Metadaten</AccordionTrigger>
          <AccordionContent>
            <Facts rows={METADATA} />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="entities">
          <AccordionTrigger>Entitäten</AccordionTrigger>
          <AccordionContent>
            <Facts rows={ENTITIES} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const frame = canvas.getByTestId('frame').getBoundingClientRect()
    const metadata = canvas.getByRole('button', { name: 'Metadaten' })
    const entities = canvas.getByRole('button', { name: 'Entitäten' })
    const height = (name: string) =>
      canvas.getByRole('region', { name }).getBoundingClientRect().height

    await step('both open from the start, each takes half and scrolls', async () => {
      await expect(metadata).toHaveAttribute('aria-expanded', 'true')
      await expect(entities).toHaveAttribute('aria-expanded', 'true')
      // Already in place on the first paint, not growing in from 0 (two 60px headers + lines)
      const inner = canvas.getByTestId('frame').clientHeight
      await expect(height('Metadaten') + height('Entitäten')).toBeCloseTo(inner - 2 * 61, 0)
      await expect(Math.abs(height('Metadaten') - height('Entitäten'))).toBeLessThanOrEqual(1)
      const region = canvas.getByRole('region', { name: 'Entitäten' })
      await expect(getComputedStyle(region).overflowY).toBe('auto')
      await expect(region.scrollHeight).toBeGreaterThan(region.clientHeight)
    })

    await step('closing one gives its space to the other', async () => {
      await userEvent.click(metadata)
      await waitFor(() => expect(canvas.queryByRole('region', { name: 'Metadaten' })).toBeNull())
      const entitiesBox = canvas.getByRole('region', { name: 'Entitäten' }).getBoundingClientRect()
      // the headers sit on top of each other, the open section reaches the bottom
      await expect(Math.round(entities.getBoundingClientRect().top)).toBe(
        Math.round(metadata.getBoundingClientRect().bottom + 1)
      )
      await expect(Math.round(entitiesBox.bottom)).toBe(Math.round(frame.bottom - 1))
    })

    await step('closing the last open one opens the other instead', async () => {
      await userEvent.click(entities)
      await expect(metadata).toHaveAttribute('aria-expanded', 'true')
      await expect(entities).toHaveAttribute('aria-expanded', 'false')
      await waitFor(() => expect(canvas.queryByRole('region', { name: 'Entitäten' })).toBeNull())
      await expect(canvas.getByRole('region', { name: 'Metadaten' })).toBeVisible()
    })
  }
}
