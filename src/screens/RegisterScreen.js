// PANTALLA 02: REGISTRO DE PACIENTE.
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  ActivityIndicator
} from 'react-native';
import styles from '../styles/RegisterScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { C } from '../components/UI';

function RegisterField({
  icon,
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  secureTextEntry = false,
  passwordVisible = false,
  onTogglePassword
}) {
  return (
    <View style={styles.fieldBlock}>
      <View style={styles.fieldLabelRow}>
        <FontAwesome name={icon} size={17} color="#62676B" style={styles.fieldIcon} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder || label}
          placeholderTextColor="#5F6266"
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          style={styles.fieldInput}
        />
        {onTogglePassword && (
          <TouchableOpacity onPress={onTogglePassword} style={styles.eyeButton}>
            <FontAwesome name={passwordVisible ? 'eye-slash' : 'eye'} size={18} color="#62676B" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

export default function RegisterScreen({ go, registerPatient }) {
  const [documentType, setDocumentType] = useState('D.N.I.');
  const [documentTypePickerVisible, setDocumentTypePickerVisible] = useState(false);
  const [document, setDocument] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [dataAuthorization, setDataAuthorization] = useState(false);
  const [touched, setTouched] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const register = async () => {
    if (isRegistering) return;
    setTouched(true);
    if (!document.trim() || !name.trim() || !surname.trim() || !birthDate.trim() || !email.trim() || !phone.trim() || !password || !confirmPassword) {
      Alert.alert('Datos incompletos', 'Completa todos los campos de registro.');
      return;
    }
    const birthDateMatch = birthDate.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!birthDateMatch) {
      Alert.alert('Fecha no válida', 'Usa el formato DD/MM/AAAA, por ejemplo 13/06/2004.');
      return;
    }
    const [, dayText, monthText, yearText] = birthDateMatch;
    const birthDateParts = [Number(dayText), Number(monthText), Number(yearText)];
    const parsedBirthDate = new Date(Date.UTC(
      birthDateParts[2],
      birthDateParts[1] - 1,
      birthDateParts[0]
    ));
    if (
      parsedBirthDate.getUTCFullYear() !== birthDateParts[2] ||
      parsedBirthDate.getUTCMonth() !== birthDateParts[1] - 1 ||
      parsedBirthDate.getUTCDate() !== birthDateParts[0]
    ) {
      Alert.alert('Fecha no válida', 'Verifica el día, mes y año de nacimiento.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Contraseñas diferentes', 'La contraseña y su confirmación deben coincidir.');
      return;
    }
    if (!terms || !dataAuthorization) {
      Alert.alert('Autorizaciones pendientes', 'Acepta los términos y el tratamiento de datos personales.');
      return;
    }

    try {
      setIsRegistering(true);
      await registerPatient({
        document: document.trim(),
        documentType,
        name: name.trim(),
        surname: surname.trim(),
        birthDate: birthDate.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password
      });
      Alert.alert('Cuenta creada', 'Tu cuenta de paciente fue registrada correctamente. Inicia sesión para continuar.');
      go('Login');
    } catch {
      // El mensaje de error ya se muestra desde la integración con la API.
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={[styles.container, { flexGrow: 1, justifyContent: 'center' }]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.brand}>
        <View>
          <Text style={styles.brandBlue}>MediCitas</Text>
          <Text style={styles.brandCyan}>Digital</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Crear cuenta</Text>

        <TouchableOpacity
          style={styles.documentTypeRow}
          onPress={() => setDocumentTypePickerVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Seleccionar tipo de documento"
        >
          <FontAwesome name="id-card" size={18} color="#62676B" style={styles.fieldIcon} />
          <Text style={styles.documentTypeText}>{documentType}</Text>
          <FontAwesome name="chevron-down" size={14} color="#62676B" />
        </TouchableOpacity>

        <RegisterField
          icon="id-card"
          label="Número de Documento"
          value={document}
          onChangeText={setDocument}
          keyboardType={documentType === 'Pasaporte' ? 'default' : 'numeric'}
        />
        <RegisterField icon="user" label="Nombres" value={name} onChangeText={setName} placeholder="Ingresa tus nombres" />
        <RegisterField icon="user" label="Apellidos" value={surname} onChangeText={setSurname} placeholder="Ingresa tus apellidos" />
        <RegisterField icon="calendar" label="Fecha de Nacimiento" value={birthDate} onChangeText={setBirthDate} placeholder="DD/MM/AAAA" />
        <RegisterField icon="envelope" label="Correo" value={email} onChangeText={setEmail} placeholder="correo@ejemplo.com" keyboardType="email-address" />
        <RegisterField icon="phone" label="Celular" value={phone} onChangeText={setPhone} placeholder="999 999 999" keyboardType="phone-pad" />
        <RegisterField
          icon="lock"
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          passwordVisible={showPassword}
          onTogglePassword={() => setShowPassword(current => !current)}
        />
        <RegisterField
          icon="lock"
          label="Confirmar Contraseña"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showConfirmPassword}
          passwordVisible={showConfirmPassword}
          onTogglePassword={() => setShowConfirmPassword(current => !current)}
        />

        {touched && (!terms || !dataAuthorization) && (
          <Text style={styles.error}>Debes aceptar ambas autorizaciones</Text>
        )}

        <TouchableOpacity style={styles.checkRow} onPress={() => setTerms(current => !current)}>
          <View style={[styles.checkbox, terms && styles.checkboxChecked]}>
            {terms && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkText}>Términos y Condiciones de Uso</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.checkRow} onPress={() => setDataAuthorization(current => !current)}>
          <View style={[styles.checkbox, dataAuthorization && styles.checkboxChecked]}>
            {dataAuthorization && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkText}>Autorización para el{"\n"}Tratamiento de Datos Personales</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.registerButton} onPress={register} disabled={isRegistering}>
          {isRegistering
            ? <ActivityIndicator color="white" />
            : <Text style={styles.registerButtonText}>Crear cuenta</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={() => go('Login')}>
          <Text style={styles.backButtonText}>Volver al inicio de sesión</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={documentTypePickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDocumentTypePickerVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.documentModal}>
            <Text style={styles.modalTitle}>Tipo de documento</Text>
            {['D.N.I.', 'Carné de extranjería', 'Pasaporte'].map(option => (
              <TouchableOpacity
                key={option}
                style={styles.documentOption}
                onPress={() => {
                  setDocumentType(option);
                  setDocument('');
                  setDocumentTypePickerVisible(false);
                }}
              >
                <FontAwesome name="id-card" size={18} color="#1769C2" />
                <Text style={styles.documentOptionText}>{option}</Text>
                {documentType === option && <FontAwesome name="check" size={16} color="#16804A" />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.documentModalCancel}
              onPress={() => setDocumentTypePickerVisible(false)}
            >
              <Text style={styles.backButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}


