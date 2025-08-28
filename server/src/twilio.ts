import Twilio from 'twilio';
import { ENV } from './env.js';

const client = Twilio(ENV.TWILIO_ACCOUNT_SID, ENV.TWILIO_AUTH_TOKEN);

// send SMS
export async function sendSms(to: string, body: string) {
  const msg = await client.messages.create({
    body,
    from: ENV.TWILIO_PHONE_NUMBER,
    to,
  });
  return msg;
}

// NOTE: For browser-based calling, you'd need Twilio Programmable Voice SDK and a token generator endpoint.
// That is complex and may require additional setup (Twilio capability tokens). This file provides SMS send helper.
