import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  header: { backgroundColor: C.pale, padding: 20, paddingTop: 34 },
  back: { color: C.primary, fontWeight: '700', marginBottom: 12, fontSize: 15 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: C.navy },
  headerSubtitle: { color: C.muted, marginTop: 5 },
  button: { backgroundColor: C.primary, padding: 15, borderRadius: 13, alignItems: 'center', marginTop: 9 },
  buttonText: { color: C.white, fontWeight: '800', fontSize: 15 },
  secondaryButton: { backgroundColor: C.white, borderWidth: 1, borderColor: C.primary },
  secondaryButtonText: { color: C.primary },
  fieldContainer: { marginBottom: 14 },
  label: { fontWeight: '700', color: C.navy, marginBottom: 6 },
  input: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 12, padding: 14, color: C.navy },
  card: { backgroundColor: C.white, padding: 16, borderRadius: 15, borderWidth: 1, borderColor: C.border, marginBottom: 12 },
  nav: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: C.white, borderTopWidth: 1, borderColor: C.border, paddingVertical: 10 },
  adminNav: { paddingVertical: 6 },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, minHeight: 48, paddingHorizontal: 2 },
  adminNavItem: { minHeight: 48, paddingHorizontal: 0 },
  navText: { fontSize: 11, color: C.muted },
  adminNavText: { fontSize: 9, textAlign: 'center' },
  navTextSelected: { color: C.primary, fontWeight: '800' }
});
