import { google } from 'googleapis';
import { ENV } from './env.js';
import type { AppointmentInput } from './types.js';

export function getOAuth2Client() {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI, GOOGLE_REFRESH_TOKEN } = ENV;
  const oAuth2Client = new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI
  );
  oAuth2Client.setCredentials({ refresh_token: GOOGLE_REFRESH_TOKEN });
  return oAuth2Client;
}

export async function createCalendarEvent(input: AppointmentInput) {
  const auth = getOAuth2Client();
  const calendar = google.calendar({ version: 'v3', auth });

  const event = {
    summary: `Appointment: ${input.patientName} ↔ ${input.doctorName}`,
    description: input.reason ?? 'Appointment',
    start: { dateTime: input.startISO, timeZone: input.timezone },
    end: { dateTime: input.endISO, timeZone: input.timezone },
    attendees: [
      ...(input.patientEmail ? [{ email: input.patientEmail }] : []),
    ],
  } as const;

  const res = await calendar.events.insert({
    calendarId: ENV.GOOGLE_CALENDAR_ID,
    requestBody: event,
    sendUpdates: 'all',
  });
  return res.data;
}
