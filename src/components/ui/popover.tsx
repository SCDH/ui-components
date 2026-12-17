import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'

import { cn } from '@/lib/utils'

function Popover({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

const PopoverBoundaryContext = React.createContext<Element | null>(null)

function PopoverContent({
  className,
  // Below the trigger, flush with its start edge (Penpot "Annotation Popup")
  align = 'start',
  sideOffset = 6,
  collisionBoundary,
  collisionPadding,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  // Inside a PopoverBoundary (e.g. a view) it stays within that area, flush with its edges;
  // otherwise it keeps 24px from the screen edges (the margin of the ViewController)
  const boundary = React.useContext(PopoverBoundaryContext)
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        collisionBoundary={collisionBoundary ?? boundary ?? undefined}
        collisionPadding={collisionPadding ?? (boundary ? 0 : 24)}
        className={cn(
          // Penpot "Popover": fixed 200px, white, 1px grey-800 border, radius 8, padding and gap 16
          'z-50 flex w-[200px] flex-col gap-4 origin-(--radix-popover-content-transform-origin) rounded-lg border border-ulb-grey-800 bg-popover p-4 text-popover-foreground shadow-[4px_4px_8px_0_rgba(0,0,0,0.05)] outline-hidden dark:border-border data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

/**
 * An area that popovers inside it stay within, e.g. a view: they move away from its edges
 * instead of the screen edges
 */
function PopoverBoundary({
  element,
  children
}: {
  /** The area; while it is `null`, the screen applies */
  element: Element | null
  children: React.ReactNode
}) {
  return (
    <PopoverBoundaryContext.Provider value={element}>{children}</PopoverBoundaryContext.Provider>
  )
}

function PopoverAnchor({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor, PopoverBoundary }
