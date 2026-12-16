// ---------------------------------------------------------------------------
// Placeholder content for the modes of a View.
// The real components (CodeView for TEI, an IIIF viewer for facsimiles) are separate tasks and
// replace these placeholders later.
// ---------------------------------------------------------------------------

import * as React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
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

export function ReadingText({ long = false }: { long?: boolean }) {
  return (
    <div className="flex flex-col gap-4 text-base leading-relaxed">
      {PARAGRAPHS.map((p, i) => (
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
  {
    category: 'person',
    label: 'Personen',
    entities: [
      { value: 'personB', label: 'PersonB', href: '#register/personB' },
      { value: 'personF', label: 'PersonF', href: '#register/personF' }
    ]
  },
  {
    category: 'place',
    label: 'Orte',
    entities: [{ value: 'stadtA', label: 'StadtA', href: '#register/stadtA' }]
  },
  {
    category: 'organisation',
    label: 'Organisationen',
    entities: [{ value: 'uniStadtA', label: 'UniStadtA', href: '#register/uniStadtA' }]
  }
]

/** The switches of all categories; everything is off at first */
export function Entities() {
  const [value, setValue] = React.useState<string[]>([])
  return (
    <div className="flex flex-col gap-4">
      {ENTITY_GROUPS.map(group => (
        <AnnotationToggleGroup
          key={group.category}
          {...group}
          value={value}
          onValueChange={setValue}
        />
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
