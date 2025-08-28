# AI Hospital Receptionist – MVP + Twilio & Socket.IO Add-ons

This ZIP includes:
- Web (React) + Server (Node/Express + TypeScript) starter from previous MVP.
- Twilio add-ons: SMS sending endpoint and a placeholder for Voice webhook/token generation.
- Socket.IO chat (real-time messaging demo between client and server).
- **Important:** Secrets (Google OAuth, Twilio credentials) are NOT included. Use `server/.env` to add them locally.

## Quick Steps
1. Unzip and install dependencies:
   - `cd server && npm install`
   - `cd ../web && npm install`
2. Fill `server/.env` (copy from `.env.example`) with your credentials.
3. Generate Google refresh token as before, and set `GOOGLE_REFRESH_TOKEN`.
4. Run server and web:
   - `cd server && npm run dev`
   - `cd ../web && npm run dev`
5. Test SMS: `POST /api/twilio/sms` with JSON `{ "to": "+91....", "body": "Test message" }`
6. Test chat UI in web — it connects to server socket.io for real-time messages.

## Security note
You pasted Twilio credentials in chat — **immediately rotate/revoke them** in your Twilio console if they were exposed. Never commit secrets into repositories. Use `.env` and keep it out of version control.
