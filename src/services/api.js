import Constants from 'expo-constants';
import { Platform } from 'react-native';

const expoHostUri = Constants.expoConfig?.hostUri;
const expoHost = expoHostUri
  ? new URL(`http://${expoHostUri}`).hostname
  : null;
const fallbackHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const API_URL = process.env.EXPO_PUBLIC_API_URL || `http://${expoHost || fallbackHost}:8080/api`;

async function request(path, options = {}, timeoutMs, timeoutMessage) {
  const controller = timeoutMs ? new AbortController() : null;
  const timeoutId = controller
    ? setTimeout(() => controller.abort(), timeoutMs)
    : null;

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      ...(controller ? { signal: controller.signal } : {}),
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });

    const text = await response.text();
    let body = null;
    if (text) body = JSON.parse(text);

    if (!response.ok) {
      throw new Error(body?.message || body?.error || `Error HTTP ${response.status}`);
    }
    return body;
  } catch (error) {
    if (controller?.signal.aborted) {
      throw new Error(timeoutMessage || 'El servidor no respondió. Verifica que el teléfono y la computadora estén en la misma red Wi-Fi.');
    }
    throw error;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

export const api = {
  health: () => request('/health'),
  getSpecialties: () => request('/specialties'),
  createSpecialty: specialty => request('/specialties', {
    method: 'POST',
    body: JSON.stringify(specialty)
  }),
  updateSpecialty: (id, specialty) => request(`/specialties/${id}`, {
    method: 'PUT',
    body: JSON.stringify(specialty)
  }),
  deleteSpecialty: id => request(`/specialties/${id}`, { method: 'DELETE' }),
  getDoctors: () => request('/doctors'),
  createDoctor: doctor => request('/doctors', {
    method: 'POST',
    body: JSON.stringify(doctor)
  }),
  updateDoctor: (id, doctor) => request(`/doctors/${id}`, {
    method: 'PUT',
    body: JSON.stringify(doctor)
  }),
  deleteDoctor: id => request(`/doctors/${id}`, { method: 'DELETE' }),
  getAppointments: () => request('/appointments'),
  createAppointment: appointment => request('/appointments', {
    method: 'POST',
    body: JSON.stringify(appointment)
  }),
  updateAppointment: (id, status) => request(`/appointments/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status })
  }),
  getScheduleSlots: () => request('/schedule-slots'),
  createScheduleSlot: slot => request('/schedule-slots', {
    method: 'POST',
    body: JSON.stringify(slot)
  }),
  deleteScheduleSlot: slot => request('/schedule-slots', {
    method: 'DELETE',
    body: JSON.stringify(slot)
  }),
  registerPatient: patient => request('/users/register', {
    method: 'POST',
    body: JSON.stringify(patient)
  }, 15000, 'El registro tardó demasiado. Intenta iniciar sesión antes de volver a registrarte, por si la cuenta llegó a guardarse.'),
  login: (document, password) => request('/users/login', {
    method: 'POST',
    body: JSON.stringify({ document, password })
  }, 8000)
};
