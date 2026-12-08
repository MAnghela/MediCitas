// PANTALLA 05: LISTA DE MÉDICOS.
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/DoctorsScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, C } from '../components/UI';

export default function DoctorsScreen({ go, specialty, setDoctor, doctors = [] }) {
  const list = specialty ? doctors.filter(item => item.specialty === specialty) : doctors;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Médicos"
        subtitle={specialty || 'Profesionales disponibles'}
        onBack={() => go('Especialidades')}
      />
      <View style={styles.body}>
        <View style={styles.listHeading}>
          <View>
            <Text style={styles.sectionTitle}>Elige a tu especialista</Text>
            <Text style={styles.sectionSubtitle}>Profesionales disponibles para atenderte</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{list.length}</Text>
          </View>
        </View>

        {list.map(item => (
          <View key={item.id} style={styles.doctorCard}>
            <View style={styles.doctorHeader}>
              <View style={styles.avatar}>
                <FontAwesome name="user-md" size={23} color={C.primary} />
              </View>
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>{item.name}</Text>
                <Text style={styles.specialty}>{item.specialty}</Text>
              </View>
            </View>

            <View style={styles.experienceRow}>
              <FontAwesome name="briefcase" size={13} color={C.muted} />
              <Text style={styles.experience}>{item.experience || 'Atención médica'}</Text>
            </View>

            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => { setDoctor(item); go('Detalle médico'); }}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel={`Ver perfil y horarios de ${item.name}`}
            >
              <Text style={styles.profileButtonText}>Ver perfil y horarios</Text>
              <FontAwesome name="arrow-right" size={13} color={C.white} />
            </TouchableOpacity>
          </View>
        ))}

        {list.length === 0 && (
          <View style={styles.emptyCard}>
            <FontAwesome name="user-md" size={26} color={C.muted} />
            <Text style={styles.emptyTitle}>Aún no hay médicos disponibles</Text>
            <Text style={styles.emptyText}>Prueba otra especialidad o vuelve más tarde.</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}


