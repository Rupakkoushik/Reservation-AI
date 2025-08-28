import { config } from 'dotenv';
import { z } from 'zod';
config();

const EnvSchema = z.object({
  PORT: z.string().default('4000'),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173'),

  // Google OAuth client creds
  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
  GOOGLE_REDIRECT_URI: z.string().default('http://localhost:5000/oauth2callback'),
  GOOGLE_REFRESH_TOKEN: z.string(),

  // Calendar
  GOOGLE_CALENDAR_ID: z.string(),

  // Twilio
  TWILIO_ACCOUNT_SID: z.string(),
  TWILIO_AUTH_TOKEN: z.string(),
  TWILIO_PHONE_NUMBER: z.string(),
});

export const ENV = EnvSchema.parse(process.env);
