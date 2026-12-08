import { StyleSheet } from 'react-native';
import { C } from './theme';

export default StyleSheet.create({
  page: { flex: 1, backgroundColor: '#EEF6FA' },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 20
  },
  brand: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  brandIcon: {
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 4,
    borderColor: '#1769C2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    backgroundColor: 'white'
  },
  brandScreen: {
    position: 'absolute',
    right: -5,
    bottom: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#20B9C6'
  },
  brandBlue: { color: '#174F8A', fontSize: 31, fontWeight: '900' },
  brandCyan: { color: '#18AFC3', fontSize: 29, fontWeight: '900', marginTop: -5 },
  card: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DDE6EC',
    paddingHorizontal: 20,
    paddingVertical: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3
  },
  welcome: { color: '#26272A', fontSize: 31, fontWeight: '900', textAlign: 'center', marginBottom: 24 },
  fieldBlock: { marginBottom: 14 },
  fieldLabelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  fieldIcon: { width: 24 },
  fieldLabel: { color: '#A53D3D', fontSize: 18, flex: 1 },
  eyeButton: { paddingHorizontal: 8, paddingVertical: 2 },
  input: {
    height: 50,
    borderBottomWidth: 1.5,
    borderBottomColor: '#C95B5B',
    color: C.navy,
    fontSize: 16,
    paddingHorizontal: 3
  },
  error: { color: '#C33F3F', marginTop: 8, fontSize: 13 },
  rememberRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: 18 },
  checkbox: {
    width: 27,
    height: 27,
    borderWidth: 2,
    borderColor: '#4F5964',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  checkboxChecked: { backgroundColor: C.primary, borderColor: C.primary },
  rememberText: { color: '#4E5358', fontSize: 16 },
  primaryButton: {
    height: 58,
    borderRadius: 29,
    backgroundColor: '#1769C2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14
  },
  primaryButtonText: { color: 'white', fontSize: 21, fontWeight: '800' },
  linkText: { color: '#1769C2', fontSize: 16, fontWeight: '700', textAlign: 'center', marginBottom: 18 },
  noAccount: { color: '#555B61', fontSize: 15, textAlign: 'center', lineHeight: 21, marginBottom: 12 },
  secondaryButton: {
    height: 54,
    borderRadius: 27,
    backgroundColor: '#174F82',
    alignItems: 'center',
    justifyContent: 'center'
  },
  secondaryButtonText: { color: 'white', fontSize: 20, fontWeight: '800' },
});
