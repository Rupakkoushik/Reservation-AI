import express from 'express';
import cors from 'cors';
import { ENV } from './env.js';
import { z } from 'zod';
import type { Appointment } from './types.js';
import { createCalendarEvent } from './calendar.js';
import { sendSms } from './twilio.js';
import http from 'http';
import { Server as IOServer } from 'socket.io';

const app = express();
app.use(cors({ origin: ENV.CLIENT_ORIGIN }));
app.use(express.json());

// In-memory store (replace with DB later)
const appointments: Appointment[] = [];

const AppointmentSchema = z.object({
  patientName: z.string().min(1),
  patientEmail: z.string().email().optional(),
  doctorName: z.string().min(1),
  reason: z.string().optional(),
  startISO: z.string().min(10),
  endISO: z.string().min(10),
  timezone: z.string().min(3),
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/appointments', async (req, res) => {
  try {
    const input = AppointmentSchema.parse(req.body);

    // 1) create on Google Calendar
    const event = await createCalendarEvent(input);

    // 2) store locally
    const appt: Appointment = { id: event.id || `${Date.now()}` , ...input };
    appointments.push(appt);

    res.json({ ok: true, appointment: appt, event });
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ ok: false, error: err?.message || 'Invalid request' });
  }
});

// Twilio SMS endpoint
app.post('/api/twilio/sms', async (req, res) => {
  try {
    const { to, body } = req.body;
    if (!to || !body) return res.status(400).json({ ok:false, error: 'to and body required' });
    const message = await sendSms(to, body);
    res.json({ ok: true, sid: message.sid });
  } catch (e:any) {
    console.error(e);
    res.status(500).json({ ok:false, error: e?.message || 'Twilio error' });
  }
});

// Simple route for voice webhook placeholder
app.post('/api/twilio/voice-webhook', (req, res) => {
  // Twilio will POST here during calls; respond with TwiML to direct call flow.
  res.set('Content-Type', 'text/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?><Response><Say voice="alice">Hello from AI Hospital Receiver. Please tell us how can we help you.</Say></Response>`);
});

// Start HTTP + Socket.IO server
const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: ENV.CLIENT_ORIGIN } });

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socket.on('chat:message', (msg) => {
    // Broadcast message to all (demo)
    io.emit('chat:message', msg);
  });
});

server.listen(Number(ENV.PORT), () => {
  console.log(`Server running on http://localhost:${ENV.PORT}`);
});
