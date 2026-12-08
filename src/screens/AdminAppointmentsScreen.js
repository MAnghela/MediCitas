// LISTADO DE CITAS PARA EL ADMINISTRADOR.
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/AdminAppointmentsScreen.styles';
import { FontAwesome } from '@expo/vector-icons';

export default function AdminAppointmentsScreen({ appointments, updateAppointmentStatus }) {
  const confirmedCount = appointments.filter(item => item.status === 'CONFIRMADA').length;
  const cancelledCount = appointments.filter(item => item.status === 'CANCELADA').length;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <FontAwesome name="calendar" size={23} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>Citas registradas</Text>
        <Text style={styles.subtitle}>Consulta y administra las reservas de los pacientes</Text>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{appointments.length}</Text>
          <Text style={styles.summaryLabel}>Total</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryValue, styles.confirmedText]}>{confirmedCount}</Text>
          <Text style={styles.summaryLabel}>Confirmadas</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryValue, styles.cancelledText]}>{cancelledCount}</Text>
          <Text style={styles.summaryLabel}>Canceladas</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Listado de citas</Text>
      {appointments.length === 0 ? (
        <View style={styles.emptyCard}>
          <FontAwesome name="calendar-o" size={35} color="#8AA5BF" />
          <Text style={styles.emptyTitle}>Aún no hay citas</Text>
          <Text style={styles.emptyText}>Las citas reservadas aparecerán aquí.</Text>
        </View>
      ) : (
        appointments.map(item => (
          <View key={item.id} style={styles.appointmentCard}>
            <View style={styles.cardHeader}>
              <View style={styles.patientIcon}>
                <FontAwesome name="user" size={18} color="#1769C2" />
              </View>
              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{item.patient || 'Paciente'}</Text>
                <Text style={styles.doctorName}>{item.doctor}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                item.status === 'CONFIRMADA' ? styles.confirmedBadge : styles.otherBadge
              ]}>
                <Text style={[
                  styles.statusText,
                  item.status === 'CONFIRMADA' ? styles.confirmedText : styles.cancelledText
                ]}>
                  {item.status}
                </Text>
              </View>
            </View>

            <View style={styles.details}>
              <Detail icon="stethoscope" text={item.specialty} />
              <Detail icon="calendar" text={item.date} />
              <Detail icon="clock-o" text={item.time} />
            </View>

            {item.status === 'CONFIRMADA' && (
              <TouchableOpacity
                style={styles.cancelButton}
                accessibilityRole="button"
                accessibilityLabel={`Cancelar cita de ${item.patient || 'paciente'}`}
                onPress={() => updateAppointmentStatus(item.id, 'CANCELADA')}
              >
                <FontAwesome name="times-circle" size={16} color="#B83C3C" />
                <Text style={styles.cancelButtonText}>Cancelar cita</Text>
              </TouchableOpacity>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

function Detail({ icon, text }) {
  return (
    <View style={styles.detailItem}>
      <FontAwesome name={icon} size={14} color="#71869B" />
      <Text style={styles.detailText}>{text || 'No especificado'}</Text>
    </View>
  );
}


