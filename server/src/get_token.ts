// Helper to generate a Refresh Token for the server using your OAuth client
import { google } from 'googleapis';
import readline from 'readline';
import { ENV } from './env.js';

const oAuth2Client = new google.auth.OAuth2(
  ENV.GOOGLE_CLIENT_ID,
  ENV.GOOGLE_CLIENT_SECRET,
  ENV.GOOGLE_REDIRECT_URI
);

const SCOPES = ['https://www.googleapis.com/auth/calendar'];
const authUrl = oAuth2Client.generateAuthUrl({ access_type: 'offline', scope: SCOPES, prompt: 'consent' });
console.log('\nAuthorize this app by visiting this url:\n');
console.log(authUrl);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('\nEnter the code from that page here: ', async (code) => {
  try {
    const { tokens } = await oAuth2Client.getToken(code);
    console.log('\nYour Refresh Token (save into server/.env as GOOGLE_REFRESH_TOKEN):\n');
    console.log(tokens.refresh_token);
  } catch (e) {
    console.error('Error retrieving access token', e);
  } finally {
    rl.close();
  }
});
