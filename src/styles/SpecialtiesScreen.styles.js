import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 20 },
  body: { padding: 18 },
  sectionTitle: { color: C.navy, fontSize: 18, fontWeight: '900', marginBottom: 12 },
  specialtyCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  specialtyIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  specialtyText: { flex: 1 },
  specialtyName: { color: C.navy, fontSize: 15, fontWeight: '800' },
  description: { color: C.muted, fontSize: 12, marginTop: 4 }
});
