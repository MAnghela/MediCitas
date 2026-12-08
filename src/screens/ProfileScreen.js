// PANTALLA 11: PERFIL Y CIERRE DE SESIÓN.
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import styles from '../styles/ProfileScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, PrimaryButton, C } from '../components/UI';

export default function ProfileScreen({ patient, role, go, resetSession }) {
  const logout = () => {
    if (resetSession) resetSession();
    go('Login');
  };

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header title="Mi perfil" subtitle="Datos de tu cuenta" />
      <View style={styles.body}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <FontAwesome name="user" size={33} color={C.primary} />
          </View>
          <Text style={styles.name}>{patient || 'Paciente'}</Text>
          <View style={styles.roleBadge}>
            <FontAwesome name="check-circle" size={13} color={C.primary} />
            <Text style={styles.roleText}>{role || 'Paciente'}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.infoIcon}>
              <FontAwesome name="shield" size={15} color={C.primary} />
            </View>
            <Text style={styles.infoTitle}>Cuenta MediCitas</Text>
          </View>
          <Text style={styles.infoText}>
            Tu cuenta está vinculada a MediCitas. Desde aquí puedes revisar tu perfil y cerrar sesión de forma segura.
          </Text>
        </View>

        <PrimaryButton title="Cerrar sesión" secondary onPress={logout} />
      </View>
    </ScrollView>
  );
}


