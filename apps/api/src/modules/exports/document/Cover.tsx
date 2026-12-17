import { Page, Text, View } from '@react-pdf/renderer';
import type { ExportDocument } from '../export-document.js';
import { PageFooter } from './PageFooter.js';
import { styles } from './theme.js';

export function Cover({ data }: { data: ExportDocument }) {
  const { name, description, createdAt, imageCount, sheets } = data;

  return (
    <Page size="A4" style={styles.page}>
      <View style={styles.cover}>
        <Text style={styles.coverTitle}>{name}</Text>
        {description ? <Text>{description}</Text> : null}
        <Text style={styles.muted}>{createdAt}</Text>
        <Text style={styles.muted}>{imageCount === 1 ? '1 imagen' : `${imageCount} imágenes`}</Text>
        {sheets.length < imageCount ? (
          <Text>
            Este documento incluye las primeras {sheets.length} de {imageCount} imágenes, en el
            orden de la colección.
          </Text>
        ) : null}
      </View>
      <PageFooter name={name} />
    </Page>
  );
}
