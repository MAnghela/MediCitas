import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: '#EEF6FA' },
  container: { alignItems: 'center', paddingHorizontal: 18, paddingTop: 16, paddingBottom: 24 },
  brand: { alignItems: 'flex-end', width: '100%', marginBottom: 10, paddingRight: 22 },
  brandBlue: { color: '#174F8A', fontSize: 23, fontWeight: '900', textAlign: 'right' },
  brandCyan: { color: '#18AFC3', fontSize: 28, fontWeight: '900', marginTop: -4, textAlign: 'right' },
  card: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DDE6EC',
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 16
  },
  title: { color: '#26272A', fontSize: 29, fontWeight: '900', textAlign: 'center', marginBottom: 18 },
  documentTypeRow: {
    height: 52,
    borderBottomWidth: 1.5,
    borderBottomColor: '#9EA8B1',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6
  },
  documentTypeText: { color: '#62676B', fontSize: 17, flex: 1 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(16, 35, 54, 0.48)', justifyContent: 'center', padding: 24 },
  documentModal: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 20 },
  modalTitle: { color: '#173B60', fontSize: 18, fontWeight: '900', marginBottom: 10 },
  documentOption: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 1, borderTopColor: '#EEF2F6' },
  documentOptionText: { color: '#425B73', fontSize: 15, flex: 1 },
  documentModalCancel: { alignItems: 'center', paddingTop: 16 },
  fieldBlock: {
    height: 58,
    borderBottomWidth: 1.5,
    borderBottomColor: '#9EA8B1',
    justifyContent: 'center'
  },
  fieldLabelRow: { flexDirection: 'row', alignItems: 'center' },
  fieldIcon: { width: 38, textAlign: 'center' },
  fieldInput: { flex: 1, color: C.navy, fontSize: 16, height: 48, paddingHorizontal: 0 },
  eyeButton: { paddingHorizontal: 8, paddingVertical: 8 },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 14 },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#62676B',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  checkboxChecked: { backgroundColor: C.primary, borderColor: C.primary },
  checkmark: { color: 'white', fontWeight: '900' },
  checkText: { color: '#1769C2', fontSize: 15, lineHeight: 21, flex: 1 },
  error: { color: '#C33F3F', fontSize: 13, marginTop: 10 },
  registerButton: {
    height: 54,
    borderRadius: 27,
    backgroundColor: '#1769C2',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18
  },
  registerButtonText: { color: 'white', fontSize: 19, fontWeight: '800' },
  backButton: { alignItems: 'center', paddingVertical: 14 },
  backButtonText: { color: '#1769C2', fontWeight: '700' }
});
