// PANTALLA 03: INICIO DEL PACIENTE.
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/HomeScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, C } from '../components/UI';

const shortcuts = [
  {
    title: 'Especialidades',
    description: 'Encuentra el área que necesitas',
    icon: 'plus-square',
    screen: 'Especialidades'
  },
  {
    title: 'Mis citas',
    description: 'Revisa tus reservas e historial',
    icon: 'calendar-check-o',
    screen: 'Mis citas'
  }
];

export default function HomeScreen({ patient, go }) {
  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="MediCitas"
        subtitle={`Hola, ${patient || 'Paciente'} · ¿Cómo podemos ayudarte?`}
      />

      <View style={styles.body}>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.heroText}>
              <Text style={styles.eyebrow}>ATENCIÓN A TU ALCANCE</Text>
              <Text style={styles.heroTitle}>Cuida tu salud con confianza</Text>
              <Text style={styles.heroDescription}>
                Encuentra especialistas y elige el horario que mejor te convenga.
              </Text>
            </View>
            <View style={styles.heroIcon}>
              <FontAwesome name="heartbeat" size={26} color={C.white} />
            </View>
          </View>
          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => go('Especialidades')}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.bookButtonText}>Reservar una cita</Text>
            <FontAwesome name="arrow-right" size={14} color={C.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Accesos rápidos</Text>
          <Text style={styles.sectionCaption}>Todo lo que necesitas, en un solo lugar</Text>
        </View>

        <View style={styles.shortcutList}>
          {shortcuts.map(item => (
            <TouchableOpacity
              key={item.screen}
              style={styles.shortcutCard}
              onPress={() => go(item.screen)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={item.title}
            >
              <View style={styles.shortcutIcon}>
                <FontAwesome name={item.icon} size={19} color={C.primary} />
              </View>
              <View style={styles.shortcutText}>
                <Text style={styles.shortcutTitle}>{item.title}</Text>
                <Text style={styles.shortcutDescription}>{item.description}</Text>
              </View>
              <FontAwesome name="angle-right" size={22} color={C.muted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.profileCard}
          onPress={() => go('Perfil')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Ir a Mi perfil"
        >
          <View style={styles.profileIcon}>
            <FontAwesome name="user-circle" size={20} color={C.primary} />
          </View>
          <View style={styles.shortcutText}>
            <Text style={styles.shortcutTitle}>Mi perfil</Text>
            <Text style={styles.shortcutDescription}>Consulta tus datos personales</Text>
          </View>
          <FontAwesome name="angle-right" size={22} color={C.muted} />
        </TouchableOpacity>

        <View style={styles.careNote}>
          <View style={styles.noteIcon}>
            <FontAwesome name="heart" size={14} color={C.green} />
          </View>
          <Text style={styles.noteText}>Tu bienestar empieza con una buena atención.</Text>
        </View>
      </View>
    </ScrollView>
  );
}


