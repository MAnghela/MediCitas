import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 24 },
  hero: {
    backgroundColor: C.primary,
    paddingHorizontal: 20,
    paddingTop: 26,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24
  },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroText: { flex: 1, paddingRight: 12 },
  eyebrow: { color: '#D5E8FF', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  heroTitle: { color: C.white, fontSize: 27, fontWeight: '900', marginTop: 7 },
  doctorName: { color: '#F0F7FF', fontSize: 15, fontWeight: '600', marginTop: 5 },
  heroIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  specialtyBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginTop: 16
  },
  specialtyText: { color: C.white, fontSize: 12, fontWeight: '700' },
  body: { paddingHorizontal: 18 },
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  statCard: {
    flex: 1,
    backgroundColor: C.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    padding: 14
  },
  statIcon: { width: 32, height: 32, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  scheduledIcon: { backgroundColor: '#EAF3FF' },
  completedIcon: { backgroundColor: '#E8F7EF' },
  statValue: { color: C.navy, fontSize: 23, fontWeight: '900', marginTop: 8 },
  statLabel: { color: C.muted, fontSize: 12, fontWeight: '600', marginTop: 1 },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 12
  },
  sectionTitle: { color: C.navy, fontSize: 18, fontWeight: '900' },
  sectionSubtitle: { color: C.muted, fontSize: 12, marginTop: 3 },
  countBadge: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center'
  },
  countText: { color: C.primary, fontSize: 13, fontWeight: '800' },
  emptyCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 18,
    paddingHorizontal: 22,
    paddingVertical: 28,
    alignItems: 'center'
  },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12
  },
  emptyTitle: { color: C.navy, fontSize: 16, fontWeight: '800' },
  emptyText: { color: C.muted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 6 },
  appointmentCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 17,
    padding: 15,
    marginBottom: 12
  },
  appointmentHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  patientInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', minWidth: 0 },
  patientIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },
  patientText: { flex: 1, minWidth: 0 },
  patientName: { color: C.navy, fontSize: 15, fontWeight: '800' },
  appointmentSpecialty: { color: C.muted, fontSize: 12, marginTop: 3 },
  statusBadge: { borderRadius: 20, paddingHorizontal: 9, paddingVertical: 6 },
  statusText: { fontSize: 10, fontWeight: '800' },
  divider: { height: 1, backgroundColor: C.border, marginVertical: 13 },
  detailsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  detailText: { color: C.muted, fontSize: 12, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 8, marginTop: 15 },
  completeButton: {
    flex: 1,
    minHeight: 42,
    backgroundColor: C.primary,
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 9
  },
  completeButtonText: { color: C.white, fontSize: 12, fontWeight: '800' },
  cancelButton: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: '#F0CACA',
    backgroundColor: '#FFF7F7',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14
  },
  cancelButtonText: { color: '#B54747', fontSize: 12, fontWeight: '800' }
});
