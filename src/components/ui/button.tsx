import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-100 whitespace-nowrap rounded-lg font-metawebpro font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scdh-blue-700 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'text-black bg-scdh-blue-300 hover:bg-scdh-blue-200 active:bg-scdh-blue-400',
        secondary:
          'bg-white border border-scdh-blue-500 text-black hover:bg-scdh-blue-100 active:bg-scdh-blue-200',
        tertiary:
          'bg-white border border-ulb-grey-200 text-black hover:bg-ulb-grey-100 active:bg-ulb-grey-200',
        link: 'text-ulb-grey-900 underline-offset-4 underline  hover:decoration-transparent',
        // Borderless icon-only button; `aria-pressed` marks it as selected
        icon: 'bg-transparent text-foreground hover:bg-ulb-grey-100 active:bg-ulb-grey-200 aria-pressed:bg-ulb-grey-300 dark:hover:bg-accent dark:active:bg-secondary dark:aria-pressed:bg-secondary'
      },
      size: {
        default: 'h-[36px] px-3 text-lg',
        sm: 'h-[28px] px-2  font-small text-md gap-075',
        lg: 'h-[36px] px-3 text-lg',
        icon: 'h-[36px] w-[36px]',
        'icon-sm': 'size-7',
        // Square corners, so that it sits flush against a row such as an AnnotationToggle
        'icon-xs': 'size-6 rounded-none'
      }
    },
    compoundVariants: [
      // The large icon button carries a 24 px icon; an icon with its own size class keeps it
      { variant: 'icon', size: 'icon', class: "[&_svg:not([class*='size-'])]:size-6" }
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'default'
    }
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
