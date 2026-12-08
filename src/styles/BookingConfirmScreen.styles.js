import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 20 },
  body: { padding: 18 },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F7EF',
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    marginBottom: 14
  },
  noticeIcon: {
    width: 25,
    height: 25,
    borderRadius: 9,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9
  },
  noticeText: { color: C.green, fontSize: 13, fontWeight: '800' },
  summaryCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 17
  },
  cardHeading: { flexDirection: 'row', alignItems: 'center' },
  headingIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11
  },
  cardTitle: { color: C.navy, fontSize: 16, fontWeight: '900' },
  cardSubtitle: { color: C.muted, fontSize: 11, marginTop: 3 },
  divider: { height: 1, backgroundColor: C.border, marginVertical: 14 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  lastDetailRow: { marginBottom: 0 },
  detailIcon: {
    width: 33,
    height: 33,
    borderRadius: 11,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },
  detailText: { flex: 1 },
  detailLabel: { color: C.muted, fontSize: 11 },
  detailValue: { color: C.navy, fontSize: 13, fontWeight: '800', marginTop: 3 }
});
