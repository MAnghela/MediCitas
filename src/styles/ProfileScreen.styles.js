import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: C.background },
  content: { flexGrow: 1, paddingBottom: 20 },
  body: { padding: 18 },
  profileCard: {
    backgroundColor: C.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 26
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 28,
    backgroundColor: C.pale,
    borderWidth: 4,
    borderColor: '#D8E9FC',
    alignItems: 'center',
    justifyContent: 'center'
  },
  name: { color: C.navy, fontSize: 20, fontWeight: '900', textAlign: 'center', marginTop: 15 },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: C.pale,
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 7,
    marginTop: 10
  },
  roleText: { color: C.primary, fontSize: 12, fontWeight: '800' },
  infoCard: {
    backgroundColor: C.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    marginTop: 14,
    marginBottom: 6
  },
  infoHeader: { flexDirection: 'row', alignItems: 'center' },
  infoIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9
  },
  infoTitle: { color: C.navy, fontSize: 14, fontWeight: '800' },
  infoText: { color: C.muted, fontSize: 12, lineHeight: 19, marginTop: 10 }
});
