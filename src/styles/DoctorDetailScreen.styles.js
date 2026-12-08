import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 22 },
  body: { padding: 18 },
  profileCard: {
    backgroundColor: C.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    padding: 22
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 28,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center'
  },
  name: { color: C.navy, fontSize: 21, fontWeight: '900', textAlign: 'center', marginTop: 14 },
  specialtyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: C.pale,
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 7,
    marginTop: 10
  },
  specialty: { color: C.primary, fontSize: 13, fontWeight: '800' },
  experienceBadge: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 12 },
  experience: { color: C.muted, fontSize: 13, fontWeight: '600' },
  aboutCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 17,
    marginTop: 14
  },
  sectionHeading: { flexDirection: 'row', alignItems: 'center' },
  aboutIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9
  },
  sectionTitle: { color: C.navy, fontSize: 15, fontWeight: '800' },
  aboutText: { color: C.muted, fontSize: 13, lineHeight: 20, marginTop: 11 },
  note: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 18 },
  noteText: { color: C.muted, fontSize: 12 }
});
