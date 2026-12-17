import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import { expect, screen, userEvent, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { Popover, PopoverBoundary, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

const meta = {
  title: 'SCDH-UI/Popover',
  component: Popover,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs']
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

/** Computed colour of a Tailwind class, read from a throwaway element */
const colourOf = (
  canvasElement: HTMLElement,
  className: string,
  property: 'color' | 'backgroundColor' | 'borderTopColor'
) => {
  const probe = document.createElement('div')
  probe.className = className
  canvasElement.append(probe)
  const colour = getComputedStyle(probe)[property]
  probe.remove()
  return colour
}

/** Opens the popover and waits until its entry animation has finished */
const open = async (canvasElement: HTMLElement) => {
  await userEvent.click(within(canvasElement).getByRole('button', { name: 'Heinrich Scholz' }))
  const content = await screen.findByRole('dialog')
  await Promise.all(content.getAnimations().map(animation => animation.finished))
  return content
}

export const Default: Story = {
  render: () => (
    // Room on the left, so that the viewport edge cannot push the popover into place
    <div className="pl-40">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="tertiary">Heinrich Scholz</Button>
        </PopoverTrigger>
        <PopoverContent>
          <p>Heinrich Scholz</p>
          <a href="#register" className="text-md underline">
            Link zum Registereintrag
          </a>
        </PopoverContent>
      </Popover>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const content = await open(canvasElement)
    const style = getComputedStyle(content)

    // Penpot "Popover": white, 1px grey-800 border, radius 8, padding and gap 16, 200px wide
    await expect(style.backgroundColor).toBe(colourOf(canvasElement, 'bg-white', 'backgroundColor'))
    await expect(style.borderTopColor).toBe(
      colourOf(canvasElement, 'border border-ulb-grey-800', 'borderTopColor')
    )
    await expect(style.borderTopWidth).toBe('1px')
    await expect(style.borderRadius).toBe('8px')
    await expect(style.padding).toBe('16px')
    await expect([style.display, style.flexDirection, style.rowGap]).toEqual([
      'flex',
      'column',
      '16px'
    ])
    await expect(content.getBoundingClientRect().width).toBe(200)
    // Tailwind prepends transparent ring shadows; the visible one is the Penpot drop shadow
    await expect(style.boxShadow).toContain('rgba(0, 0, 0, 0.05) 4px 4px 8px 0px')

    // Opens below the trigger, flush with its left edge, 6px apart
    const trigger = within(canvasElement)
      .getByRole('button', { name: 'Heinrich Scholz' })
      .getBoundingClientRect()
    const box = content.getBoundingClientRect()
    await expect([box.top - trigger.bottom, box.left - trigger.left]).toEqual([6, 0])
  }
}

/** Near the bottom of the screen the popover flips above its trigger */
export const NearBottomEdge: Story = {
  render: () => (
    <div className="fixed bottom-2 left-40">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="tertiary">Heinrich Scholz</Button>
        </PopoverTrigger>
        <PopoverContent>
          <p>Heinrich Scholz</p>
          <a href="#register" className="text-md underline">
            Link zum Registereintrag
          </a>
        </PopoverContent>
      </Popover>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const content = await open(canvasElement)

    // Above the trigger, still flush with its left edge, 6px apart (Radix rounds the
    // position to whole pixels, so a popover of fractional height may be off by half a pixel)
    const trigger = within(canvasElement)
      .getByRole('button', { name: 'Heinrich Scholz' })
      .getBoundingClientRect()
    const box = content.getBoundingClientRect()
    await expect(Math.abs(trigger.top - box.bottom - 6)).toBeLessThanOrEqual(0.5)
    await expect(box.left - trigger.left).toBe(0)
  }
}

/**
 * Near the right edge of the screen the popover moves left, but keeps 24px from the edge (the
 * margin of the ViewController), so that on a phone it stays inside the column
 */
export const NearRightEdge: Story = {
  render: () => (
    <div className="fixed top-10 right-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="tertiary">Heinrich Scholz</Button>
        </PopoverTrigger>
        <PopoverContent>
          <p>Heinrich Scholz</p>
          <a href="#register" className="text-md underline">
            Link zum Registereintrag
          </a>
        </PopoverContent>
      </Popover>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const content = await open(canvasElement)
    const box = content.getBoundingClientRect()

    await expect(document.documentElement.clientWidth - box.right).toBe(24)
  }
}

/** A grey area of 320px with the trigger at its right end, the area as `PopoverBoundary` */
function BoundaryDemo() {
  const [area, setArea] = React.useState<HTMLDivElement | null>(null)
  return (
    <div ref={setArea} data-testid="area" className="flex w-[320px] justify-end bg-ulb-grey-050">
      <PopoverBoundary element={area}>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="tertiary">Heinrich Scholz</Button>
          </PopoverTrigger>
          <PopoverContent>
            <p>Heinrich Scholz</p>
            <a href="#register" className="text-md underline">
              Link zum Registereintrag
            </a>
          </PopoverContent>
        </Popover>
      </PopoverBoundary>
    </div>
  )
}

/**
 * Inside a `PopoverBoundary` (e.g. a view) the popover stays within that area, flush with its
 * edges, even where the screen would leave room
 */
export const InsideBoundary: Story = {
  render: () => <BoundaryDemo />,
  play: async ({ canvasElement }) => {
    const content = await open(canvasElement)
    const area = within(canvasElement).getByTestId('area').getBoundingClientRect()
    const box = content.getBoundingClientRect()

    await expect(Math.abs(box.right - area.right)).toBeLessThanOrEqual(0.5)
  }
}
