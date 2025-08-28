import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { createAppointment } from './api';
import { io } from 'socket.io-client';

function toISO(date: string, time: string) {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const start = new Date(`${date}T${time}:00`);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const startISO = start.toISOString();
  const endISO = end.toISOString();
  return { startISO, endISO, timezone: tz };
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [doctorName, setDoctorName] = useState('Dr. Sharma');
  const [reason, setReason] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  // Socket.IO chat
  const [socket, setSocket] = useState<any>(null);
  const [chatMsgs, setChatMsgs] = useState<any[]>([]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    const s = io('http://localhost:4000');
    setSocket(s);
    s.on('chat:message', (m:any) => setChatMsgs(prev => [...prev, m]));
    return () => { s.disconnect(); };
  }, []);

  const sendChat = () => {
    if (!socket) return;
    socket.emit('chat:message', { from: patientName || 'Guest', text: chatInput, time: new Date().toISOString() });
    setChatInput('');
  };

  const handleBook = async () => {
    setLoading(true);
    setMsg('');
    try {
      const { startISO, endISO, timezone } = toISO(date, time);
      const payload = {
        patientName,
        patientEmail: patientEmail || undefined,
        doctorName,
        reason: reason || undefined,
        startISO,
        endISO,
        timezone,
      };
      const res = await createAppointment(payload);
      if (res.ok) setMsg(t('booked'));
      else setMsg(res.error || 'Error');
    } catch (e: any) {
      setMsg(e?.response?.data?.error || e?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1>{t('title')}</h1>
          <p>{t('subtitle')}</p>
          <button className="lang" onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en')}>
            {t('lang')}
          </button>
        </div>
        <div className="form">
          <label>{t('yourName')}</label>
          <input value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="Rupak" />

          <label>{t('yourEmail')}</label>
          <input value={patientEmail} onChange={(e) => setPatientEmail(e.target.value)} placeholder="you@example.com" />

          <label>{t('doctor')}</label>
          <input value={doctorName} onChange={(e) => setDoctorName(e.target.value)} placeholder="Dr. Sharma" />

          <label>{t('reason')}</label>
          <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="General checkup" />

          <div className="grid">
            <div>
              <label>{t('date')}</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label>{t('time')}</label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>

          <button disabled={loading} onClick={handleBook}>
            {loading ? 'Booking…' : t('book')}
          </button>
          {msg && <p className="msg">{msg}</p>}

          <hr style={{marginTop:20, marginBottom:10}} />

          <div>
            <h3>Live Chat (Demo)</h3>
            <div style={{height:150, overflow:'auto', background:'#081024', padding:8, borderRadius:8}}>
              {chatMsgs.map((m,i) => <div key={i}><b>{m.from}:</b> {m.text}</div>)}
            </div>
            <input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Type message..." />
            <button onClick={sendChat}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
