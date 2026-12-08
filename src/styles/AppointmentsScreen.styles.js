import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 20 },
  body: { padding: 18 },
  summaryCard: {
    backgroundColor: C.primary,
    borderRadius: 18,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 23
  },
  summaryIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11
  },
  summaryText: { flex: 1 },
  summaryTitle: { color: C.white, fontSize: 14, fontWeight: '800' },
  summarySubtitle: { color: '#D5E8FF', fontSize: 11, marginTop: 4 },
  summaryCount: {
    minWidth: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8
  },
  summaryCountText: { color: C.primary, fontWeight: '900' },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: C.navy, fontSize: 18, fontWeight: '900' },
  sectionCount: {
    marginLeft: 9,
    color: C.primary,
    backgroundColor: C.pale,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    fontSize: 11,
    fontWeight: '800'
  },
  emptyCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    padding: 22
  },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11
  },
  emptyTitle: { color: C.navy, fontSize: 16, fontWeight: '800' },
  emptyText: { color: C.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 6 },
  emptyButton: {
    alignSelf: 'stretch',
    minHeight: 43,
    backgroundColor: C.primary,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16
  },
  emptyButtonText: { color: C.white, fontSize: 13, fontWeight: '800' },
  appointmentCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 15,
    marginBottom: 11
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  doctorIcon: {
    width: 41,
    height: 41,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center'
  },
  doctorInfo: { flex: 1 },
  doctorName: { color: C.navy, fontSize: 14, fontWeight: '900' },
  specialty: { color: C.primary, fontSize: 11, fontWeight: '700', marginTop: 3 },
  statusBadge: { borderRadius: 15, paddingHorizontal: 9, paddingVertical: 6 },
  statusText: { fontSize: 10, fontWeight: '800' },
  divider: { height: 1, backgroundColor: C.border, marginVertical: 13 },
  details: { flexDirection: 'row', flexWrap: 'wrap', gap: 15 },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  detailText: { color: C.muted, fontSize: 12, fontWeight: '600' },
  cancelButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#FFF7F7',
    borderWidth: 1,
    borderColor: '#F0D5D5',
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginTop: 14
  },
  cancelButtonText: { color: '#B54747', fontSize: 12, fontWeight: '800' },
  historySection: { marginTop: 11 },
  historyToggle: {
    minHeight: 52,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 11
  },
  historyIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9
  },
  historyToggleText: { flex: 1, color: C.navy, fontSize: 13, fontWeight: '800' },
  historyCount: {
    minWidth: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: C.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginRight: 8
  },
  historyCountText: { color: C.muted, fontSize: 10, fontWeight: '800' }
});
