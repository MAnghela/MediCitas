import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 20 },
  body: { padding: 18 },
  hero: {
    backgroundColor: C.primary,
    borderRadius: 22,
    padding: 19,
    marginBottom: 23,
    overflow: 'hidden'
  },
  heroTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  heroText: { flex: 1, paddingRight: 10 },
  eyebrow: { color: '#D5E8FF', fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  heroTitle: { color: C.white, fontSize: 22, lineHeight: 28, fontWeight: '900', marginTop: 8 },
  heroDescription: { color: '#E8F2FF', fontSize: 13, lineHeight: 19, marginTop: 7 },
  heroIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.17)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  bookButton: {
    backgroundColor: C.white,
    borderRadius: 12,
    minHeight: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 17
  },
  bookButtonText: { color: C.primary, fontSize: 14, fontWeight: '800' },
  sectionHeading: { marginBottom: 13 },
  sectionTitle: { color: C.navy, fontSize: 19, fontWeight: '900' },
  sectionCaption: { color: C.muted, fontSize: 12, marginTop: 4 },
  shortcutList: { gap: 10 },
  shortcutCard: {
    minHeight: 76,
    backgroundColor: C.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },
  shortcutIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  shortcutText: { flex: 1 },
  shortcutTitle: { color: C.navy, fontSize: 15, fontWeight: '800' },
  shortcutDescription: { color: C.muted, fontSize: 12, marginTop: 4 },
  profileCard: {
    minHeight: 72,
    backgroundColor: C.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10
  },
  profileIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  careNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  noteIcon: { marginRight: 7 },
  noteText: { color: C.muted, fontSize: 12, fontWeight: '600' }
});
