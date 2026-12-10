import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'

import { cn } from '@/lib/utils'

type AccordionLayout = 'standard' | 'split'

interface AccordionContextValue {
  layout: AccordionLayout
  muted: boolean
  /** Split layout only: items announce their value, so closing the last open one can swap */
  register?: (value: string) => () => void
}

const AccordionContext = React.createContext<AccordionContextValue>({
  layout: 'standard',
  muted: false
})

interface AccordionOptions {
  /** Grey background behind the open content */
  muted?: boolean
}

type StandardProps = React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root> & {
  /** `standard`: each section is as high as its content */
  layout?: 'standard'
}

type SplitProps = Omit<
  AccordionPrimitive.AccordionMultipleProps,
  'type' | 'value' | 'defaultValue'
> & {
  /**
   * `split`: fills its container; the open sections share the height and scroll on their own,
   * a closed one shrinks to its header. One section always stays open: closing the last open
   * one opens the others.
   */
  layout: 'split'
  type?: 'multiple'
} & (
    | { value: string[]; defaultValue?: never }
    /** The sections open at the start (required, so they are in place on the first paint) */
    | { defaultValue: string[]; value?: never }
  )

export type AccordionProps = (StandardProps | SplitProps) & AccordionOptions

const Accordion = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ muted = false, layout, ...props }, ref) =>
  layout === 'split' ? (
    <SplitAccordion ref={ref} muted={muted} {...(props as Omit<SplitProps, 'layout'>)} />
  ) : (
    <AccordionContext.Provider value={{ layout: 'standard', muted }}>
      <AccordionPrimitive.Root
        ref={ref}
        {...(props as React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>)}
      />
    </AccordionContext.Provider>
  )
)
Accordion.displayName = 'Accordion'

const SplitAccordion = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Root>,
  Omit<SplitProps, 'layout'> & { muted: boolean }
>(({ muted, value, defaultValue, onValueChange, className, ...props }, ref) => {
  // Item values in mount order, to know which sections to open when the last one closes
  const [items, setItems] = React.useState<string[]>([])
  const [internal, setInternal] = React.useState<string[]>(defaultValue ?? [])
  const open = value ?? internal

  const register = React.useCallback((item: string) => {
    setItems(current => (current.includes(item) ? current : [...current, item]))
    return () => setItems(current => current.filter(v => v !== item))
  }, [])

  const change = (next: string[]) => {
    if (next.length === 0) {
      next = items.filter(item => !open.includes(item))
      if (next.length === 0) return
    }
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const context = React.useMemo(
    () => ({ layout: 'split' as const, muted, register }),
    [muted, register]
  )

  return (
    <AccordionContext.Provider value={context}>
      <AccordionPrimitive.Root
        ref={ref}
        {...props}
        type="multiple"
        value={open}
        onValueChange={change}
        className={cn('flex h-full min-h-0 flex-col', className)}
      />
    </AccordionContext.Provider>
  )
})
SplitAccordion.displayName = 'SplitAccordion'

const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, value, ...props }, ref) => {
  const { layout, register } = React.useContext(AccordionContext)
  React.useLayoutEffect(() => register?.(value), [register, value])
  return (
    <AccordionPrimitive.Item
      ref={ref}
      value={value}
      className={cn(
        // Split: header and content are direct flex children of the column
        layout === 'split' ? 'contents' : 'border-b border-ulb-grey-200 dark:border-border',
        className
      )}
      {...props}
    />
  )
})
AccordionItem.displayName = 'AccordionItem'

/** The whole header is the button; the chevron only shows the state. */
const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => {
  const { layout } = React.useContext(AccordionContext)
  return (
    <AccordionPrimitive.Header
      className={cn(
        'flex shrink-0 border-ulb-grey-200 dark:border-border',
        // Split: always a line below; standard: the item's line closes it when collapsed
        layout === 'split' ? 'border-b' : 'data-[state=open]:border-b'
      )}
    >
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn(
          // No hover fill (as in the Facet header): the hand cursor over the whole header is enough
          'group flex flex-1 cursor-pointer items-center gap-3 py-3 pr-2 text-left text-lg outline-none',
          'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-scdh-blue-700',
          'disabled:cursor-default disabled:opacity-50',
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">{children}</span>
        <span aria-hidden className="grid size-9 shrink-0 place-items-center">
          <ChevronDown className="size-6 transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
})
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const { layout, muted } = React.useContext(AccordionContext)
  const split = layout === 'split'
  return (
    <AccordionPrimitive.Content
      ref={ref}
      // Split: the section scrolls, so keyboard users must be able to reach it
      tabIndex={split ? 0 : undefined}
      className={cn(
        'text-sm',
        muted && 'bg-ulb-grey-050 dark:bg-secondary',
        split
          ? [
              'min-h-0 flex-[1_1_0] overflow-auto border-b border-ulb-grey-200 outline-none dark:border-border',
              'data-[state=open]:animate-accordion-split-open data-[state=closed]:animate-accordion-split-close motion-reduce:animate-none',
              'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-scdh-blue-700'
            ]
          : 'overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down'
      )}
      {...props}
    >
      <div className={cn('p-4', className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
})
AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
