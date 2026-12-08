// PANTALLA 04: ESPECIALIDADES.
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/SpecialtiesScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, C } from '../components/UI';
import SpecialtyIcon from '../components/SpecialtyIcon';

export default function SpecialtiesScreen({ go, setSpecialty, specialties = [] }) {
  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Especialidades"
        onBack={() => go('Inicio')}
      />
      <View style={styles.body}>
        <Text style={styles.sectionTitle}>Áreas disponibles</Text>
        {specialties.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.specialtyCard}
            onPress={() => { setSpecialty(item.name); go('Médicos'); }}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={`Ver médicos de ${item.name}`}
          >
            <View style={styles.specialtyIcon}>
              <SpecialtyIcon name={item.name} size={22} />
            </View>
            <View style={styles.specialtyText}>
              <Text style={styles.specialtyName}>{item.name}</Text>
              <Text style={styles.description}>{item.description || 'Consulta médicos disponibles'}</Text>
            </View>
            <FontAwesome name="angle-right" size={22} color={C.muted} />
          </TouchableOpacity>
        ))}
        {specialties.length === 0 && (
          <Text style={styles.description}>Aún no hay especialidades registradas.</Text>
        )}
      </View>
    </ScrollView>
  );
}


