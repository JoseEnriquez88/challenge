import { createRequire } from 'node:module';
import { Font, StyleSheet } from '@react-pdf/renderer';

const require = createRequire(import.meta.url);

/** DejaVu ships whole TTF files, with accents, ñ and the symbols NASA texts use. */
Font.register({
  family: 'DejaVu',
  fonts: [
    { src: require.resolve('dejavu-fonts-ttf/ttf/DejaVuSans.ttf') },
    { src: require.resolve('dejavu-fonts-ttf/ttf/DejaVuSans-Bold.ttf'), fontWeight: 'bold' },
  ],
});
// The default hyphenation is English: words are never split.
Font.registerHyphenationCallback((word) => [word]);

const MUTED = '#4b5563';

export const styles = StyleSheet.create({
  page: {
    fontFamily: 'DejaVu',
    fontSize: 10,
    color: '#111827',
    paddingTop: 40,
    paddingHorizontal: 40,
    paddingBottom: 56,
  },
  cover: { flexGrow: 1, justifyContent: 'center', gap: 12 },
  coverTitle: { fontSize: 28, fontWeight: 'bold' },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  heading: { fontSize: 11, fontWeight: 'bold', marginTop: 10, marginBottom: 4 },
  paragraph: { marginBottom: 4 },
  muted: { color: MUTED },
  picture: { height: 300, objectFit: 'contain', marginBottom: 10 },
  missingPicture: {
    height: 80,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: { marginTop: 10, color: '#1d4ed8' },
  footer: {
    position: 'absolute',
    bottom: 24,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 8,
    color: MUTED,
  },
});
