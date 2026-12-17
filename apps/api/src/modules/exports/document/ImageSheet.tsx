import { AI_CONTEXT_TITLE, AI_DISCLAIMER, type EnrichmentContent } from '@orbita/contracts';
import { Image, Link, Page, Text, View } from '@react-pdf/renderer';
import type { ExportSheet } from '../export-document.js';
import { PageFooter } from './PageFooter.js';
import { styles } from './theme.js';

/** One image per page; long texts continue on the next one. */
export function ImageSheet({ sheet, name }: { sheet: ExportSheet; name: string }) {
  const { title, facts, description, note, ai, originalUrl, picture } = sheet;

  return (
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.titleRule} />
      {picture ? (
        <Image src={picture} style={styles.picture} />
      ) : (
        <View style={styles.missingPicture}>
          <Text style={styles.muted}>No pudimos descargar esta imagen.</Text>
        </View>
      )}
      <View style={styles.facts}>
        {facts.map(({ label, value }) => (
          <Text key={label} style={styles.fact}>
            <Text style={styles.factLabel}>{label}: </Text>
            {value}
          </Text>
        ))}
      </View>
      {description ? (
        <>
          <Text style={styles.heading}>Descripción</Text>
          <Text style={styles.paragraph}>{description}</Text>
        </>
      ) : null}
      {note ? (
        <>
          <Text style={styles.heading}>Tu nota</Text>
          <Text style={styles.paragraph}>{note}</Text>
        </>
      ) : null}
      {ai ? <AiContext content={ai} /> : null}
      <Link src={originalUrl} style={styles.link}>
        Ver la imagen original
      </Link>
      <PageFooter name={name} />
    </Page>
  );
}

function AiContext({ content }: { content: EnrichmentContent }) {
  const { summary, curiosities, historicalContext, caveat } = content;

  return (
    <View style={styles.ai}>
      <Text style={styles.heading}>{AI_CONTEXT_TITLE}</Text>
      <Text style={[styles.paragraph, styles.muted]}>{AI_DISCLAIMER}</Text>
      <Text style={styles.paragraph}>{summary}</Text>
      <Text style={styles.heading}>Datos curiosos</Text>
      {curiosities.map((curiosity, index) => (
        <Text key={index} style={styles.paragraph}>
          • {curiosity}
        </Text>
      ))}
      <Text style={styles.heading}>Contexto histórico</Text>
      <Text style={styles.paragraph}>{historicalContext}</Text>
      {caveat ? <Text style={styles.muted}>Para tener en cuenta: {caveat}</Text> : null}
    </View>
  );
}
