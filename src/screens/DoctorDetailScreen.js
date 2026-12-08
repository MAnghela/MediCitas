// PANTALLA 06: PERFIL DEL MÉDICO.
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import styles from '../styles/DoctorDetailScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, PrimaryButton, C } from '../components/UI';

export default function DoctorDetailScreen({ doctor, go }) {
  if (!doctor) return null;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Perfil del médico"
        subtitle="Conoce a tu especialista"
        onBack={() => go('Médicos')}
      />
      <View style={styles.body}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <FontAwesome name="user-md" size={35} color={C.primary} />
          </View>
          <Text style={styles.name}>{doctor.name}</Text>
          <View style={styles.specialtyBadge}>
            <FontAwesome name="heart" size={12} color={C.primary} />
            <Text style={styles.specialty}>{doctor.specialty}</Text>
          </View>
          <View style={styles.experienceBadge}>
            <FontAwesome name="briefcase" size={13} color={C.muted} />
            <Text style={styles.experience}>{doctor.experience || 'Disponible para agendar'}</Text>
          </View>
        </View>

        <View style={styles.aboutCard}>
          <View style={styles.sectionHeading}>
            <View style={styles.aboutIcon}>
              <FontAwesome name="info-circle" size={16} color={C.primary} />
            </View>
            <Text style={styles.sectionTitle}>Acerca del médico</Text>
          </View>
          <Text style={styles.aboutText}>
            {doctor.about || `Consulta los horarios de atención para ${doctor.specialty}.`}
          </Text>
        </View>

        <View style={styles.note}>
          <FontAwesome name="calendar-check-o" size={15} color={C.green} />
          <Text style={styles.noteText}>Elige un horario disponible para continuar.</Text>
        </View>
        <PrimaryButton title="Elegir fecha y horario" onPress={() => go('Seleccionar horario')} />
      </View>
    </ScrollView>
  );
}


