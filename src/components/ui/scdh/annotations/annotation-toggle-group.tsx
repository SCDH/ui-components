import * as React from 'react'
import { SquareArrowOutUpRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useControllableState } from '@/hooks/use-controllable-state'
import { cn } from '@/lib/utils'
import type { AnnotationCategory } from './annotation-category'
import { useAnnotationSelection } from './annotation-provider'
import { AnnotationToggle } from './annotation-toggle'

/** One entity of a category, e.g. a person, with the link to its register entry */
export interface AnnotationEntity {
  value: string
  label: string
  href?: string
}

export interface AnnotationToggleGroupProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'defaultValue'
> {
  category: AnnotationCategory
  /** Name of the category, e.g. "Personen" */
  label: string
  entities: AnnotationEntity[]
  /** Values of the entities that are switched on (controlled) */
  value?: string[]
  /** Values of the entities that are switched on at first (uncontrolled) */
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

/**
 * The switches of one category (Penpot "Annotation Toggle" in the "Entitäten" section): a bold
 * header switch above one row per entity, each with a small link to its register entry.
 */
const AnnotationToggleGroup = React.forwardRef<HTMLDivElement, AnnotationToggleGroupProps>(
  (
    { category, label, entities, value, defaultValue = [], onValueChange, className, ...props },
    ref
  ) => {
    // Inside an AnnotationProvider (and without a `value` of its own) the group shares its selection
    const shared = useAnnotationSelection()
    const [selected, setSelected] = useControllableState<string[]>({
      value: value ?? shared?.value,
      defaultValue,
      onChange: next => {
        if (value === undefined) shared?.setValue(next)
        onValueChange?.(next)
      }
    })

    const toggle = (entity: string, on: boolean) =>
      setSelected(on ? [...selected, entity] : selected.filter(v => v !== entity))

    // The header shows as on only when every entity is on; it switches all on, or all off
    const allOn = entities.length > 0 && entities.every(entity => selected.includes(entity.value))
    const toggleAll = (on: boolean) => {
      const others = selected.filter(v => !entities.some(entity => entity.value === v))
      setSelected(on ? [...others, ...entities.map(entity => entity.value)] : others)
    }

    return (
      <div
        ref={ref}
        role="group"
        aria-label={label}
        className={cn('flex flex-col items-start gap-1', className)}
        {...props}
      >
        <AnnotationToggle
          category={category}
          variant="header"
          pressed={allOn}
          onPressedChange={toggleAll}
        >
          {label}
        </AnnotationToggle>
        {entities.map(entity => (
          <div key={entity.value} className="flex items-center">
            <AnnotationToggle
              category={category}
              pressed={selected.includes(entity.value)}
              onPressedChange={on => toggle(entity.value, on)}
            >
              {entity.label}
            </AnnotationToggle>
            {entity.href && (
              <Button variant="icon" size="icon-xs" asChild>
                <a href={entity.href} aria-label={`Registereintrag: ${entity.label}`}>
                  <SquareArrowOutUpRight />
                </a>
              </Button>
            )}
          </div>
        ))}
      </div>
    )
  }
)
AnnotationToggleGroup.displayName = 'AnnotationToggleGroup'

export { AnnotationToggleGroup }
