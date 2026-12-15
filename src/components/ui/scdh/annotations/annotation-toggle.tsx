import * as React from 'react'
import * as TogglePrimitive from '@radix-ui/react-toggle'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { type AnnotationCategory, annotationCategoryColours } from './annotation-category'

const annotationToggleVariants = cva(
  [
    // Penpot "Annotation Toggle": 24px row, 2px bar on the left, name 8px after it
    'inline-flex h-6 items-center border-l-2 border-ulb-grey-200 bg-ulb-grey-050 px-2 text-left text-md text-foreground transition-colors',
    // Off: hover previews the category colour, pressing darkens the row
    'hover:border-(--annotation-strong) active:border-(--annotation-strong) active:bg-ulb-grey-100',
    // On: category bar on a darker row, darker still on hover and press
    'data-[state=on]:border-(--annotation-strong) data-[state=on]:bg-ulb-grey-100 data-[state=on]:hover:bg-ulb-grey-200 data-[state=on]:active:bg-ulb-grey-200',
    // Focus only adds the ring; the bar keeps showing the state
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-scdh-blue-700',
    'disabled:pointer-events-none disabled:opacity-50',
    'dark:bg-transparent dark:hover:bg-accent dark:data-[state=on]:bg-secondary dark:data-[state=on]:hover:bg-accent'
  ],
  {
    variants: {
      variant: {
        /** One entity, e.g. a person */
        entity: 'font-normal',
        /** Header Toggle: switches a whole category */
        header: 'font-bold'
      }
    },
    defaultVariants: {
      variant: 'entity'
    }
  }
)

export interface AnnotationToggleProps
  extends
    React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root>,
    VariantProps<typeof annotationToggleVariants> {
  /** Category of the entity; sets the colour of the bar */
  category: AnnotationCategory
}

/** Switches the annotations of one entity (e.g. a person) in the reading text on and off */
const AnnotationToggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  AnnotationToggleProps
>(({ className, category, variant, ...props }, ref) => (
  <TogglePrimitive.Root
    ref={ref}
    className={cn(
      annotationCategoryColours[category],
      annotationToggleVariants({ variant }),
      className
    )}
    {...props}
  />
))
AnnotationToggle.displayName = 'AnnotationToggle'

export { AnnotationToggle, annotationToggleVariants }
