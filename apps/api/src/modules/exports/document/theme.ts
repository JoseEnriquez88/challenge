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

/**
 * The identity of the web: its dark colours on the cover. The sheets stay light, so they can
 * be printed, with a darker accent to be readable on white.
 */
const COLORS = {
  canvas: '#0b0e14',
  ink: '#e8ecf2',
  muted: '#9aa4b2',
  accent: '#6ea8fe',
  text: '#111827',
  textMuted: '#4b5563',
  accentOnWhite: '#1d4ed8',
  line: '#d1d5db',
  tint: '#eef4ff',
};

export const styles = StyleSheet.create({
  page: {
    fontFamily: 'DejaVu',
    fontSize: 10,
    lineHeight: 1.45,
    color: COLORS.text,
    paddingTop: 40,
    paddingHorizontal: 40,
    paddingBottom: 56,
  },
  coverPage: { backgroundColor: COLORS.canvas, color: COLORS.ink },
  cover: { flexGrow: 1, justifyContent: 'center', gap: 12 },
  brand: { color: COLORS.accent, fontSize: 12, fontWeight: 'bold', letterSpacing: 3 },
  coverTitle: { fontSize: 30, fontWeight: 'bold', lineHeight: 1.2 },
  coverRule: { width: 64, height: 3, backgroundColor: COLORS.accent },
  coverPicture: { height: 300, objectFit: 'cover', borderRadius: 8 },
  coverMuted: { color: COLORS.muted },
  title: { fontSize: 17, fontWeight: 'bold', lineHeight: 1.25 },
  titleRule: {
    width: 48,
    height: 2,
    marginTop: 6,
    marginBottom: 12,
    backgroundColor: COLORS.accentOnWhite,
  },
  heading: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.accentOnWhite,
    marginTop: 12,
    marginBottom: 4,
  },
  paragraph: { marginBottom: 4 },
  muted: { color: COLORS.textMuted },
  picture: { height: 300, objectFit: 'contain', marginBottom: 10 },
  missingPicture: {
    height: 80,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  facts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.line,
  },
  fact: { width: '50%', paddingRight: 8, color: COLORS.textMuted },
  factLabel: { fontWeight: 'bold' },
  ai: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingBottom: 10,
    backgroundColor: COLORS.tint,
    borderRadius: 6,
  },
  link: { marginTop: 10, color: COLORS.accentOnWhite },
  footer: {
    position: 'absolute',
    bottom: 24,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 8,
    // Readable on the white sheets and on the dark cover.
    color: '#6b7280',
  },
});
