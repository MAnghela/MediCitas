// PANTALLA 01: INICIO DE SESIÓN.
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator
} from 'react-native';
import styles from '../styles/LoginScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { C } from '../components/UI';
import { api } from '../services/api';

export default function LoginScreen({
  go,
  setPatient,
  setPatientId,
  setRole,
  setLoggedDoctor,
  refreshData
}) {
  const [document, setDocument] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const login = async () => {
    if (isSubmitting) return;
    setTouched(true);
    const normalizedDocument = document.trim();
    if (!/^\d{8}$/.test(normalizedDocument)) {
      Alert.alert('Documento no válido', 'Ingresa exactamente 8 números.');
      return;
    }

    if (!password) {
      Alert.alert('Datos incompletos', 'Ingresa tu documento de 8 números y contraseña.');
      return;
    }

    setIsSubmitting(true);
    try {
      const databaseUser = await api.login(normalizedDocument, password);
      try {
        await refreshData();
      } catch (refreshError) {
        Alert.alert(
          'Sesión iniciada',
          `No se pudieron actualizar los paneles desde PostgreSQL: ${refreshError.message}`
        );
      }
      setPatient(databaseUser.name);
      setPatientId(databaseUser.patientId ?? null);
      setRole(databaseUser.role);
      setLoggedDoctor(databaseUser.doctorId || null);
      go(databaseUser.role === 'Administrador'
        ? 'Administración'
        : databaseUser.role === 'Medico'
          ? 'Agenda médica'
          : 'Inicio');
      return;
    } catch (apiError) {
      Alert.alert('Acceso denegado', apiError.message || 'El documento o la contraseña no son válidos.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.brand}>
        <View style={styles.brandIcon}>
          <FontAwesome name="stethoscope" size={31} color="#1769C2" />
          <View style={styles.brandScreen} />
        </View>
        <View>
          <Text style={styles.brandBlue}>MediCitas</Text>
          <Text style={styles.brandCyan}>Digital</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.welcome}>Bienvenido(a)</Text>

        <View style={styles.fieldBlock}>
          <View style={styles.fieldLabelRow}>
            <FontAwesome name="id-card" size={17} color="#173B60" style={styles.fieldIcon} />
            <Text style={styles.fieldLabel}>DNI </Text>
          </View>
          <TextInput
            value={document}
            onChangeText={value => setDocument(value.replace(/\D/g, '').slice(0, 8))}
            placeholder="Ingresa los 8 números"
            placeholderTextColor="#A7B1BC"
            keyboardType="numeric"
            maxLength={8}
            style={styles.input}
          />
          {touched && !/^\d{8}$/.test(document) && (
            <Text style={styles.error}>El DNI debe tener exactamente 8 números</Text>
          )}
        </View>

        <View style={styles.fieldBlock}>
          <View style={styles.fieldLabelRow}>
            <FontAwesome name="lock" size={17} color="#173B60" style={styles.fieldIcon} />
            <Text style={styles.fieldLabel}>Contraseña</Text>
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(current => !current)}
            >
              <FontAwesome
                name={showPassword ? 'eye-slash' : 'eye'}
                size={17}
                color="#A53D3D"
              />
            </TouchableOpacity>
          </View>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Ingresa tu contraseña"
            placeholderTextColor="#A7B1BC"
            secureTextEntry={!showPassword}
            style={styles.input}
          />
          {touched && !password && (
            <Text style={styles.error}>La contraseña no puede estar vacía</Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.rememberRow}
          onPress={() => setRemember(current => !current)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, remember && styles.checkboxChecked]}>
            {remember && <FontAwesome name="check" size={15} color="#FFFFFF" />}
          </View>
          <Text style={styles.rememberText}>Recordar Cuenta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={login}
          activeOpacity={0.85}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? <ActivityIndicator color="#FFFFFF" />
            : <Text style={styles.primaryButtonText}>Ingresar</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Alert.alert('Recuperar contraseña', 'Esta opción estará disponible al conectar el sistema con el servidor.')}>
          <Text style={styles.linkText}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>

        <Text style={styles.noAccount}>¿Aún no tienes una cuenta{"\n"}MediCitas Digital?</Text>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => go('Registro')}
          activeOpacity={0.85}
        >
          <Text style={styles.secondaryButtonText}>Crear cuenta</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}


