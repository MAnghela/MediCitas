import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: 22, paddingBottom: 28 },
  successIcon: {
    width: 76,
    height: 76,
    borderRadius: 25,
    backgroundColor: '#E8F7EF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center'
  },
  title: { color: C.navy, fontSize: 24, fontWeight: '900', textAlign: 'center', marginTop: 16 },
  subtitle: { color: C.muted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 7, marginBottom: 22 },
  appointmentCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 18,
    padding: 17
  },
  cardHeading: { flexDirection: 'row', alignItems: 'center' },
  doctorIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11
  },
  doctorInfo: { flex: 1 },
  doctorName: { color: C.navy, fontSize: 15, fontWeight: '900' },
  specialty: { color: C.primary, fontSize: 12, fontWeight: '700', marginTop: 3 },
  divider: { height: 1, backgroundColor: C.border, marginVertical: 14 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 10 },
  detailText: { color: C.muted, fontSize: 13, fontWeight: '600' },
  statusBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#E8F7EF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginTop: 3
  },
  canceledBadge: { backgroundColor: '#FFF4E5' },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.green },
  canceledDot: { backgroundColor: '#B45309' },
  statusText: { color: C.green, fontSize: 11, fontWeight: '800' },
  canceledText: { color: '#B45309' },
  actions: { marginTop: 12 }
});
