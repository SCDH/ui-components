/** Kinds of register entities that can be annotated in the reading text */
export type AnnotationCategory = 'person' | 'place' | 'organisation'

/**
 * Sets the colours of a category as CSS variables, so that toggles and marks share them:
 * `--annotation-light` for the background of a mark, `--annotation-medium` for its hover and
 * `--annotation-strong` for bars and edges
 */
export const annotationCategoryColours: Record<AnnotationCategory, string> = {
  person:
    '[--annotation-light:var(--color-yellow-100)] [--annotation-medium:var(--color-yellow-200)] [--annotation-strong:var(--color-yellow-400)]',
  place:
    '[--annotation-light:var(--color-blue-100)] [--annotation-medium:var(--color-blue-200)] [--annotation-strong:var(--color-blue-400)]',
  organisation:
    '[--annotation-light:var(--color-pink-100)] [--annotation-medium:var(--color-pink-200)] [--annotation-strong:var(--color-pink-400)]'
}

/** Name of a category as shown above an entity in the popover of a mark */
export const annotationCategoryLabels: Record<AnnotationCategory, string> = {
  person: 'Personen',
  place: 'Orte',
  organisation: 'Organisationen'
}
