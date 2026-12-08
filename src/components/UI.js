// COMPONENTES COMPARTIDOS.
// Los colores y estilos compartidos están en src/styles.
import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import styles from '../styles/UI.styles';
import { FontAwesome } from '@expo/vector-icons';
import { C } from '../styles/theme';

export { C };

export function Header({ title, subtitle, onBack }) {
  return (
    <View style={styles.header}>
      {onBack ? <TouchableOpacity onPress={onBack}><Text style={styles.back}>‹  Volver</Text></TouchableOpacity> : null}
      <Text style={styles.headerTitle}>{title}</Text>
      {!!subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
    </View>
  );
}

export function PrimaryButton({ title, onPress, secondary = false }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, secondary && styles.secondaryButton]}>
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{title}</Text>
    </TouchableOpacity>
  );
}

export function Field({ label, value, onChangeText, placeholder, secureTextEntry = false, keyboardType = 'default' }) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
        style={styles.input}
      />
    </View>
  );
}

export function Card({ children, onPress }) {
  const Wrapper = onPress ? TouchableOpacity : View;
  return <Wrapper onPress={onPress} style={styles.card}>{children}</Wrapper>;
}

export function BottomNav({ current, go, role = 'Paciente' }) {
  const tabsByRole = {
    Paciente: [['Inicio', 'home'], ['Especialidades', 'plus-circle'], ['Mis citas', 'calendar-check-o'], ['Perfil', 'user-circle']],
    Medico: [['Agenda médica', 'calendar'], ['Perfil', 'user-circle']],
    Administrador: [
      ['Administración', 'cog', 'Panel'],
      ['Médicos administrados', 'user-md', 'Médicos'],
      ['Especialidades administradas', 'stethoscope', 'Especial.'],
      ['Horarios administrados', 'calendar', 'Horarios'],
      ['Citas registradas', 'calendar-check-o', 'Citas'],
      ['Perfil', 'user-circle']
    ]
  };
  const tabs = tabsByRole[role] || tabsByRole.Paciente;
  return (
    <View style={[styles.nav, role === 'Administrador' && styles.adminNav]}>
      {tabs.map(([name, icon, label = name]) => (
        <TouchableOpacity
          key={name}
          onPress={() => go(name)}
          style={[styles.navItem, role === 'Administrador' && styles.adminNavItem]}
          accessibilityRole="button"
          accessibilityLabel={`Ir a ${label}`}
          accessibilityState={{ selected: current === name }}
          activeOpacity={0.7}
        >
          <FontAwesome name={icon} size={18} color={current === name ? C.primary : C.muted} />
          <Text style={[
            styles.navText,
            role === 'Administrador' && styles.adminNavText,
            current === name && styles.navTextSelected
          ]}>
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}


