import axios from 'axios';

export const API = axios.create({ baseURL: 'http://localhost:4000/api' });

export type CreateApptPayload = { patientName: string; patientEmail?: string; doctorName: string; reason?: string; startISO: string; endISO: string; timezone: string; };

export async function createAppointment(payload: CreateApptPayload) {
  const { data } = await API.post('/appointments', payload);
  return data;
}

export async function sendSms(to: string, body: string) {
  const { data } = await API.post('/twilio/sms', { to, body });
  return data;
}
