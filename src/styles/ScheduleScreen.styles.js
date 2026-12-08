import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 20 },
  body: { padding: 18 },
  dateCard: {
    backgroundColor: C.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center'
  },
  dateIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  dateText: { flex: 1, minWidth: 0 },
  dateLabel: { color: C.muted, fontSize: 11, fontWeight: '700' },
  dateValue: { color: C.navy, fontSize: 12, fontWeight: '800', marginTop: 4, textTransform: 'capitalize' },
  changeDate: { flexDirection: 'row', alignItems: 'center', gap: 5, marginLeft: 8 },
  changeDateText: { color: C.primary, fontSize: 11, fontWeight: '800' },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 23,
    marginBottom: 12
  },
  sectionTitle: { color: C.navy, fontSize: 18, fontWeight: '900' },
  sectionSubtitle: { color: C.muted, fontSize: 11, marginTop: 4 },
  slotList: { gap: 9 },
  slot: {
    minHeight: 55,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center'
  },
  selectedSlot: { backgroundColor: C.pale, borderColor: C.primary },
  unavailableSlot: { backgroundColor: '#EEF1F4', borderColor: '#E1E6EB', opacity: 0.75 },
  slotIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11
  },
  selectedSlotIcon: { backgroundColor: C.primary },
  unavailableSlotIcon: { backgroundColor: '#E1E6EB' },
  slotText: { flex: 1, color: C.navy, fontSize: 14, fontWeight: '800' },
  selectedSlotText: { color: C.primary },
  unavailableText: { color: C.muted },
  unavailableLabel: { color: C.muted, fontSize: 10, fontWeight: '700' },
  emptyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    marginTop: 10
  },
  emptyText: { flex: 1, color: C.muted, fontSize: 12, lineHeight: 18 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(17, 39, 61, 0.48)',
    justifyContent: 'center',
    padding: 20
  },
  calendarModal: {
    backgroundColor: C.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: C.border
  },
  modalHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modalTitle: { color: C.navy, fontSize: 17, fontWeight: '900' },
  modalSubtitle: { color: C.muted, fontSize: 11, marginTop: 4 },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 12
  },
  monthArrow: { width: 35, height: 35, alignItems: 'center', justifyContent: 'center' },
  monthTitle: { color: C.navy, fontSize: 15, fontWeight: '800', textTransform: 'capitalize' },
  weekRow: { flexDirection: 'row', marginBottom: 4 },
  weekDay: { width: '14.2857%', textAlign: 'center', color: C.muted, fontSize: 11, fontWeight: '800', paddingVertical: 7 },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.2857%', height: 42, alignItems: 'center', justifyContent: 'center' },
  dayCircle: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  selectedDayCircle: { backgroundColor: C.primary },
  pastDayCircle: { backgroundColor: 'transparent' },
  dayText: { color: C.navy, fontSize: 12, fontWeight: '600' },
  selectedDayText: { color: C.white, fontWeight: '900' },
  pastDayText: { color: '#B9C4D0' }
});
