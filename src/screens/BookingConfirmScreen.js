// PANTALLA 08: RESUMEN ANTES DE CONFIRMAR.
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import styles from '../styles/BookingConfirmScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, PrimaryButton, C } from '../components/UI';
import { APPOINTMENT_DURATION_MINUTES } from '../data/appointmentTimes';

export default function BookingConfirmScreen({ doctor, selectedSlot, selectedDate, go, confirmBooking }) {
  const details = [
    { label: 'Médico', value: doctor?.name, icon: 'user-md' },
    { label: 'Especialidad', value: doctor?.specialty, icon: 'heart' },
    { label: 'Fecha', value: selectedDate, icon: 'calendar' },
    { label: 'Hora', value: selectedSlot, icon: 'clock-o' },
    { label: 'Duración', value: `${APPOINTMENT_DURATION_MINUTES} minutos`, icon: 'hourglass-half' }
  ];

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Confirmar cita"
        subtitle="Revisa los datos antes de reservar"
        onBack={() => go('Seleccionar horario')}
      />
      <View style={styles.body}>
        <View style={styles.notice}>
          <View style={styles.noticeIcon}>
            <FontAwesome name="check" size={14} color={C.green} />
          </View>
          <Text style={styles.noticeText}>Ya casi está lista tu cita</Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.cardHeading}>
            <View style={styles.headingIcon}>
              <FontAwesome name="file-text-o" size={17} color={C.primary} />
            </View>
            <View>
              <Text style={styles.cardTitle}>Resumen de la cita</Text>
              <Text style={styles.cardSubtitle}>Verifica la información</Text>
            </View>
          </View>
          <View style={styles.divider} />

          {details.map((item, index) => (
            <View key={item.label} style={[styles.detailRow, index === details.length - 1 && styles.lastDetailRow]}>
              <View style={styles.detailIcon}>
                <FontAwesome name={item.icon} size={14} color={C.primary} />
              </View>
              <View style={styles.detailText}>
                <Text style={styles.detailLabel}>{item.label}</Text>
                <Text style={styles.detailValue}>{item.value || 'Por confirmar'}</Text>
              </View>
            </View>
          ))}
        </View>

        <PrimaryButton title="Confirmar reserva" onPress={confirmBooking} />
        <PrimaryButton title="Volver a horarios" secondary onPress={() => go('Seleccionar horario')} />
      </View>
    </ScrollView>
  );
}


