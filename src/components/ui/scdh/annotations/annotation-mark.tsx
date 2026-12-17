import * as React from 'react'

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import {
  type AnnotationCategory,
  annotationCategoryColours,
  annotationCategoryLabels
} from './annotation-category'
import { useAnnotationSelection } from './annotation-provider'
import type { AnnotationEntity } from './annotation-toggle-group'

export interface AnnotationMarkProps extends React.HTMLAttributes<HTMLSpanElement> {
  category: AnnotationCategory
  /** The entity the passage refers to */
  entity: AnnotationEntity
}

/**
 * A passage of the reading text that refers to a register entity. While its entity is switched
 * on in the surrounding `AnnotationProvider`, it is highlighted in the colour of its category and
 * opens a popover with the entity and the link to its register entry; otherwise it is plain text.
 */
const AnnotationMark = React.forwardRef<HTMLSpanElement, AnnotationMarkProps>(
  ({ category, entity, className, onKeyDown, ...props }, ref) => {
    const selection = useAnnotationSelection()
    const on = selection?.value.includes(entity.value) ?? false

    if (!on) return <span ref={ref} className={className} {...props} />

    return (
      <Popover>
        <PopoverTrigger asChild>
          <span
            ref={ref}
            role="button"
            tabIndex={0}
            className={cn(
              annotationCategoryColours[category],
              // Penpot "Annotation Mark": light background, 2px edge below in the category colour
              'border-b-2 border-(--annotation-strong) bg-(--annotation-light) transition-colors hover:bg-(--annotation-medium)',
              'focus-visible:outline-2 focus-visible:outline-scdh-blue-700',
              className
            )}
            // A span is no button: Enter and Space open the popover, as on a button
            onKeyDown={event => {
              onKeyDown?.(event)
              if (!event.defaultPrevented && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault()
                event.currentTarget.click()
              }
            }}
            {...props}
          />
        </PopoverTrigger>
        <PopoverContent aria-label={entity.label} className={annotationCategoryColours[category]}>
          {/* Penpot "Popover": category bar, the category above the name */}
          <div className="flex flex-col border-l-2 border-(--annotation-strong) pl-2">
            <span className="text-md text-ulb-grey-800 dark:text-muted-foreground">
              {annotationCategoryLabels[category]}
            </span>
            <span className="text-base">{entity.label}</span>
          </div>
          {entity.href && (
            <a
              href={entity.href}
              className="self-start text-md text-ulb-grey-800 underline underline-offset-4 hover:decoration-transparent dark:text-muted-foreground"
            >
              Link zum Registereintrag
            </a>
          )}
        </PopoverContent>
      </Popover>
    )
  }
)
AnnotationMark.displayName = 'AnnotationMark'

export { AnnotationMark }
