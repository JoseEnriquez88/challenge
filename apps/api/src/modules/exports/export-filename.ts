/** Only ASCII letters, numbers and dashes, safe in a header and in any file system. */
export function exportFilename(collectionName: string): string {
  const slug = collectionName
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 60)
    .replace(/^-+|-+$/g, '');

  return `${slug || 'coleccion'}.pdf`;
}
