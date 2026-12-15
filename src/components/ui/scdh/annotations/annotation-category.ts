/** Kinds of register entities that can be annotated in the reading text */
export type AnnotationCategory = 'person' | 'place' | 'organisation'

/**
 * Sets the colours of a category as CSS variables, so that toggles and marks share them:
 * `--annotation-strong` for bars and edges
 */
export const annotationCategoryColours: Record<AnnotationCategory, string> = {
  person: '[--annotation-strong:var(--color-yellow-400)]',
  place: '[--annotation-strong:var(--color-blue-400)]',
  organisation: '[--annotation-strong:var(--color-pink-400)]'
}
