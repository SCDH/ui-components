import * as React from 'react'

import { useControllableState } from '@/hooks/use-controllable-state'

interface AnnotationSelection {
  /** Values of the entities that are switched on */
  value: string[]
  setValue: (value: string[]) => void
}

const AnnotationContext = React.createContext<AnnotationSelection | null>(null)

export interface AnnotationProviderProps {
  /** Values of the entities that are switched on (controlled) */
  value?: string[]
  /** Values of the entities that are switched on at first (uncontrolled); default none */
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  children: React.ReactNode
}

/**
 * Shares which entities are switched on between the switches (`AnnotationToggleGroup`) and the
 * marks in the reading text (`AnnotationMark`), e.g. around a `ViewController`, so that one
 * switch applies to all views at once.
 */
function AnnotationProvider({
  value,
  defaultValue = [],
  onValueChange,
  children
}: AnnotationProviderProps) {
  const [selected, setSelected] = useControllableState<string[]>({
    value,
    defaultValue,
    onChange: onValueChange
  })
  const selection = React.useMemo(
    () => ({ value: selected, setValue: setSelected }),
    [selected, setSelected]
  )
  return <AnnotationContext.Provider value={selection}>{children}</AnnotationContext.Provider>
}

/** The shared selection, or `null` outside an `AnnotationProvider` */
function useAnnotationSelection() {
  return React.useContext(AnnotationContext)
}

export { AnnotationProvider, useAnnotationSelection }
