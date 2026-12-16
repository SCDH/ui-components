import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { ArrowUpIcon, DownloadIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

const meta = {
  title: 'SCDH-UI/Button',
  component: Button,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary', 'link', 'icon'],
      description: 'Button variant from shadcn/ui'
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-xs'],
      description: 'Button size from shadcn/ui'
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state'
    },
    asChild: {
      control: 'boolean',
      description: 'Use Radix Slot for composition'
    }
  },
  args: { onClick: fn() }
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

// Variants
export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary'
  }
}

export const Secondary: Story = {
  args: {
    children: 'Button',
    variant: 'secondary'
  }
}

export const Tertiary: Story = {
  args: {
    children: 'Button',
    variant: 'tertiary'
  }
}

export const Link: Story = {
  args: {
    children: 'Button',
    variant: 'link'
  }
}

// Sizes
export const Small: Story = {
  args: {
    children: 'Button',
    size: 'sm'
  }
}

export const Large: Story = {
  args: {
    children: 'Button',
    size: 'lg'
  }
}

export const Icon: Story = {
  args: {
    children: <ArrowUpIcon />,
    size: 'icon',
    'aria-label': 'Upload'
  }
}

/** Measures a button and its icon: [button width, button height, icon size, corner radius]. */
const measure = (canvasElement: HTMLElement) => {
  const button = canvasElement.querySelector('button')!
  const box = button.getBoundingClientRect()
  return [
    box.width,
    box.height,
    button.querySelector('svg')!.getBoundingClientRect().width,
    getComputedStyle(button).borderRadius
  ]
}

/**
 * Borderless icon-only button (Penpot type `icon`), e.g. for pager arrows or closing a view:
 * 36 px with a 24 px icon. Always set an `aria-label`.
 */
export const IconOnly: Story = {
  args: {
    children: <ArrowUpIcon />,
    variant: 'icon',
    size: 'icon',
    'aria-label': 'Nach oben'
  },
  play: async ({ canvasElement }) => {
    await expect(measure(canvasElement)).toEqual([36, 36, 24, '8px'])

    // Lucide icons are drawn with a 1px stroke at any size, as in the design
    const icon = canvasElement.querySelector('svg.lucide')!
    await expect(getComputedStyle(icon).strokeWidth).toBe('1px')
    await expect(getComputedStyle(icon.querySelector('path')!).vectorEffect).toBe(
      'non-scaling-stroke'
    )
  }
}

/** Smaller icon-only button (Penpot type `icon_sm`): 28 px with a 16 px icon. */
export const IconOnlySmall: Story = {
  args: {
    children: <ArrowUpIcon />,
    variant: 'icon',
    size: 'icon-sm',
    'aria-label': 'Nach oben'
  },
  play: async ({ canvasElement }) => {
    await expect(measure(canvasElement)).toEqual([28, 28, 16, '8px'])
  }
}

/** Smallest icon-only button (Penpot type `icon_xs`), e.g. next to a line of text: 24 px, square corners. */
export const IconOnlyExtraSmall: Story = {
  args: {
    children: <ArrowUpIcon />,
    variant: 'icon',
    size: 'icon-xs',
    'aria-label': 'Nach oben'
  },
  play: async ({ canvasElement }) => {
    await expect(measure(canvasElement)).toEqual([24, 24, 16, '0px'])
  }
}

/** Selected icon button: a toggle with `aria-pressed`, darker than hover and active. */
export const IconOnlySelected: Story = {
  args: {
    children: <ArrowUpIcon />,
    variant: 'icon',
    size: 'icon',
    'aria-pressed': true,
    'aria-label': 'Nach oben'
  },
  play: async ({ canvasElement }) => {
    const probe = document.createElement('div')
    probe.className = 'bg-ulb-grey-300'
    canvasElement.append(probe)
    const grey300 = getComputedStyle(probe).backgroundColor
    probe.remove()

    await expect(getComputedStyle(canvasElement.querySelector('button')!).backgroundColor).toBe(
      grey300
    )
  }
}

/** An icon-only button with another variant keeps the 16 px icon. */
export const TertiaryIconOnly: Story = {
  args: {
    children: <ArrowUpIcon />,
    variant: 'tertiary',
    size: 'icon',
    'aria-label': 'Nach oben'
  },
  play: async ({ canvasElement }) => {
    await expect(measure(canvasElement)).toEqual([36, 36, 16, '8px'])
  }
}

// Combined Examples
export const IconWithText: Story = {
  args: {
    children: (
      <>
        <DownloadIcon />
        Download
      </>
    ),
    size: 'lg',
    variant: 'primary'
  }
}

export const SmallWithIcon: Story = {
  args: {
    children: (
      <>
        <DownloadIcon />
        Download
      </>
    ),
    size: 'sm',
    variant: 'secondary'
  }
}

// States
export const Disabled: Story = {
  args: {
    children: 'Button',
    disabled: true
  }
}
