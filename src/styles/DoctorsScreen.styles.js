import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 20 },
  body: { padding: 18 },
  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14
  },
  sectionTitle: { color: C.navy, fontSize: 18, fontWeight: '900' },
  sectionSubtitle: { color: C.muted, fontSize: 12, marginTop: 4 },
  countBadge: {
    minWidth: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8
  },
  countText: { color: C.primary, fontSize: 13, fontWeight: '800' },
  doctorCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 15,
    marginBottom: 12
  },
  doctorHeader: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  doctorInfo: { flex: 1 },
  doctorName: { color: C.navy, fontSize: 16, fontWeight: '900' },
  specialty: { color: C.primary, fontSize: 13, fontWeight: '700', marginTop: 4 },
  experienceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14 },
  experience: { color: C.muted, fontSize: 12, fontWeight: '600' },
  profileButton: {
    minHeight: 44,
    backgroundColor: C.primary,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 15
  },
  profileButtonText: { color: C.white, fontSize: 13, fontWeight: '800' },
  emptyCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    padding: 24
  },
  emptyTitle: { color: C.navy, fontSize: 15, fontWeight: '800', marginTop: 12 },
  emptyText: { color: C.muted, fontSize: 12, textAlign: 'center', marginTop: 5 }
});
