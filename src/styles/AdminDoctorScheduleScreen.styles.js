import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 24 },
  body: { padding: 18 },
  doctorCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22
  },
  doctorIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11
  },
  doctorInfo: { flex: 1 },
  doctorName: { color: C.navy, fontSize: 15, fontWeight: '900' },
  doctorSpecialty: { color: C.primary, fontSize: 12, fontWeight: '700', marginTop: 4 },
  adminBadge: {
    width: 31,
    height: 31,
    borderRadius: 11,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center'
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  sectionTitleWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle: { color: C.navy, fontSize: 18, fontWeight: '900' },
  countBadge: {
    minWidth: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6
  },
  countText: { color: C.primary, fontSize: 11, fontWeight: '900' },
  calendarOnlyButton: {
    width: 42,
    height: 42,
    backgroundColor: C.primary,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2
  },
  emptyCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 17,
    alignItems: 'center',
    padding: 23
  },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11
  },
  emptyTitle: { color: C.navy, fontSize: 15, fontWeight: '800' },
  emptyText: { color: C.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 5 },
  dateGroup: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 10
  },
  dateHeader: {
    minHeight: 68,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateHeaderMain: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center' },
  scheduleIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11
  },
  scheduleInfo: { flex: 1 },
  scheduleDate: { color: C.navy, fontSize: 13, fontWeight: '800' },
  dateCaption: { color: C.muted, fontSize: 10, marginTop: 4 },
  dateCount: {
    minWidth: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6
  },
  dateCountText: { color: C.primary, fontSize: 11, fontWeight: '900' },
  dateChevron: { marginLeft: 9 },
  addTimeButton: {
    width: 36,
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.primary,
    borderRadius: 10,
    marginLeft: 7
  },
  deleteDateButton: {
    width: 32,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6
  },
  noHoursRow: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingHorizontal: 15,
    paddingVertical: 14
  },
  noHoursText: { color: C.muted, fontSize: 12 },
  scheduleTimeRow: {
    minHeight: 54,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingHorizontal: 15,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 5 },
  scheduleTime: { color: C.muted, fontSize: 12, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 7, marginLeft: 8 },
  actionButton: { width: 33, height: 33, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  deleteButton: { backgroundColor: '#FFF0F0' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(16, 35, 54, 0.48)', justifyContent: 'center', padding: 20 },
  modalCard: { backgroundColor: C.white, borderRadius: 20, padding: 20 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  modalTitle: { color: C.navy, fontSize: 18, fontWeight: '900' },
  modalSubtitle: { color: C.muted, fontSize: 12, marginTop: 4 },
  fieldLabel: { color: C.navy, fontSize: 12, fontWeight: '700', marginBottom: 6 },
  selectedDate: {
    minHeight: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.background,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 13
  },
  selectedDateText: { color: C.navy, fontSize: 14, fontWeight: '700' },
  timeHint: { color: C.muted, fontSize: 11, lineHeight: 16, marginBottom: 8 },
  timeOptionsScroll: { maxHeight: 205, marginBottom: 13 },
  timeOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  timeOption: {
    width: '28%',
    minHeight: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2
  },
  selectedTimeOption: { backgroundColor: C.primary, borderColor: C.primary },
  registeredTimeOption: { backgroundColor: '#F0F3F6', borderColor: '#E0E5EA', opacity: 0.65 },
  timeOptionText: { color: C.navy, fontSize: 9, fontWeight: '700' },
  selectedTimeOptionText: { color: C.white, fontWeight: '900' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 3 },
  cancelButton: { flex: 1, height: 45, borderRadius: 12, backgroundColor: '#F0F4F7', alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: C.muted, fontWeight: '800' },
  saveButton: {
    flex: 1,
    height: 45,
    borderRadius: 12,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  saveText: { color: C.white, fontWeight: '800' },
  calendarCard: { backgroundColor: C.white, borderRadius: 20, padding: 20 },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13
  },
  monthArrow: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center'
  },
  monthTitle: { color: C.navy, fontSize: 15, fontWeight: '800', textTransform: 'capitalize' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  calendarCell: {
    width: '14.2857%',
    height: 41,
    alignItems: 'center',
    justifyContent: 'center'
  },
  calendarDay: { borderRadius: 12 },
  disabledCalendarDay: { opacity: 0.35 },
  weekDay: {
    width: '14.2857%',
    height: 32,
    color: C.muted,
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
    textAlignVertical: 'center'
  },
  calendarDayText: { color: C.navy, fontSize: 13, fontWeight: '700' },
  disabledCalendarDayText: { color: C.muted },
  calendarHint: { color: C.muted, fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 10 }
});
