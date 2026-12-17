// ---------------------------------------------------------------------------
// Placeholder content for the modes of a View.
// The real components (CodeView for TEI, an IIIF viewer for facsimiles) are separate tasks and
// replace these placeholders later.
// ---------------------------------------------------------------------------

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { AnnotationMark } from '@/components/ui/scdh/annotations/annotation-mark'
import { AnnotationToggleGroup } from '@/components/ui/scdh/annotations/annotation-toggle-group'
import type { AnnotationToggleGroupProps } from '@/components/ui/scdh/annotations/annotation-toggle-group'

const PARAGRAPHS = [
  'Sehr geehrter Herr Kollege!',
  '[Testtext] Für Ihren Brief und die beigelegte Arbeit danke ich Ihnen. Ich habe sie mit Interesse gelesen und werde Ihnen in den nächsten Wochen ausführlicher antworten. Herr Prof. PersonF lässt Sie herzlich grüßen.',
  '[Testtext] Eine Einladung nach StadtA lässt sich gewiss einrichten. Ich werde mit der UniStadtA sprechen und Ihnen die formale Einladung zusenden, sobald der Termin feststeht.',
  'Mit freundlichen Grüßen\nPersonB'
]

const FILLER =
  '[Testtext] Dabei hat es sich gezeigt, dass man auch die Axiomatisierungstheoreme sehr einfach auf die für den Kalkül ohne Funktionale zurückführen kann. Es würde mich sehr interessieren, wie Sie selbst zu meinen neuen Untersuchungen stehen.'

/** The register entities named in the reading text */
const ENTITIES = {
  personB: { value: 'personB', label: 'PersonB', href: '#register/personB' },
  personF: { value: 'personF', label: 'PersonF', href: '#register/personF' },
  stadtA: { value: 'stadtA', label: 'StadtA', href: '#register/stadtA' },
  uniStadtA: { value: 'uniStadtA', label: 'UniStadtA', href: '#register/uniStadtA' }
}

/** The paragraphs with their passages marked as annotations (as an app maps them from TEI) */
const ANNOTATED_PARAGRAPHS = [
  PARAGRAPHS[0],
  <>
    [Testtext] Für Ihren Brief und die beigelegte Arbeit danke ich Ihnen. Ich habe sie mit Interesse
    gelesen und werde Ihnen in den nächsten Wochen ausführlicher antworten. Herr{' '}
    <AnnotationMark category="person" entity={ENTITIES.personF}>
      Prof. PersonF
    </AnnotationMark>{' '}
    lässt Sie herzlich grüßen.
  </>,
  <>
    [Testtext] Eine Einladung nach{' '}
    <AnnotationMark category="place" entity={ENTITIES.stadtA}>
      StadtA
    </AnnotationMark>{' '}
    lässt sich gewiss einrichten. Ich werde mit der{' '}
    <AnnotationMark category="organisation" entity={ENTITIES.uniStadtA}>
      UniStadtA
    </AnnotationMark>{' '}
    sprechen und Ihnen die formale Einladung zusenden, sobald der Termin feststeht.
  </>,
  <>
    Mit freundlichen Grüßen
    {'\n'}
    <AnnotationMark category="person" entity={ENTITIES.personB}>
      PersonB
    </AnnotationMark>
  </>
]

/** The letter; with `annotated`, its register entities are marked (see `AnnotationMark`) */
export function ReadingText({
  long = false,
  annotated = false
}: {
  long?: boolean
  annotated?: boolean
}) {
  return (
    <div className="flex flex-col gap-4 text-base leading-relaxed">
      {(annotated ? ANNOTATED_PARAGRAPHS : PARAGRAPHS).map((p, i) => (
        <p key={i} className="whitespace-pre-line">
          {p}
        </p>
      ))}
      {long && Array.from({ length: 10 }, (_, i) => <p key={`f${i}`}>{FILLER}</p>)}
    </div>
  )
}

const TEI = `<?xml version="1.0" encoding="UTF-8"?>
<TEI xmlns="http://www.tei-c.org/ns/1.0" xml:id="Test_PersonB_PersonA_1956-10-02">
  <teiHeader>
    <fileDesc>
      <titleStmt>
        <title>PersonB an PersonA</title>
      </titleStmt>
    </fileDesc>
  </teiHeader>
  <text>
    <body>
      <p>Sehr geehrter Herr Kollege!</p>
      <p>[Testtext] Für Ihren Brief und die beigelegte Arbeit danke ich Ihnen.</p>
    </body>
  </text>
</TEI>`

export function TeiSource({ long = false }: { long?: boolean }) {
  return (
    <pre className="rounded-md bg-ulb-grey-050 p-4 font-mono text-sm whitespace-pre-wrap dark:bg-secondary">
      {long ? Array.from({ length: 6 }, () => TEI).join('\n') : TEI}
    </pre>
  )
}

export function FacsimilePlaceholder() {
  return (
    <div role="img" aria-label="Faksimile (Platzhalter)" className="aspect-[3/4] w-full bg-black" />
  )
}

const METADATA: [string, string[]][] = [
  ['Absender', ['Person A']],
  ['Absendeort', ['Ort A']],
  ['Empfänger', ['Person B']],
  ['Personen', ['Person C', 'Person D', 'Person E']],
  ['Orte', ['Ort A', 'Ort B', 'Ort C']],
  ['Organisationen', ['MathVereinigung', 'Universität Ort A']]
]

export function Metadata({ rows = METADATA }: { rows?: [string, string[]][] }) {
  return (
    <dl className="flex flex-col gap-3 text-md">
      {rows.map(([term, values]) => (
        <div key={term}>
          <dt className="font-medium">{term}</dt>
          {values.map(v => (
            <dd key={v}>{v}</dd>
          ))}
        </div>
      ))}
    </dl>
  )
}

/** The entities named in the reading text, by category */
const ENTITY_GROUPS: Pick<AnnotationToggleGroupProps, 'category' | 'label' | 'entities'>[] = [
  { category: 'person', label: 'Personen', entities: [ENTITIES.personB, ENTITIES.personF] },
  { category: 'place', label: 'Orte', entities: [ENTITIES.stadtA] },
  { category: 'organisation', label: 'Organisationen', entities: [ENTITIES.uniStadtA] }
]

/**
 * The switches of all categories, everything off at first. Inside an `AnnotationProvider` they
 * share its selection with the marks in the reading text.
 */
export function Entities() {
  return (
    <div className="flex flex-col gap-4">
      {ENTITY_GROUPS.map(group => (
        <AnnotationToggleGroup key={group.category} {...group} />
      ))}
    </div>
  )
}

/** "Metadaten" and "Entitäten" in one column: a split Accordion that brings its own headers. */
export function MetadataAndEntities() {
  return (
    <Accordion layout="split" muted defaultValue={['metadata', 'entities']}>
      <AccordionItem value="metadata">
        <AccordionTrigger>Metadaten</AccordionTrigger>
        <AccordionContent>
          <Metadata rows={METADATA.slice(0, 3)} />
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="entities">
        <AccordionTrigger>Entitäten</AccordionTrigger>
        <AccordionContent>
          <Entities />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
