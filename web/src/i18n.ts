import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = { en: { translation: { title: 'AI Hospital Receptionist', subtitle: 'Book an appointment via chat', yourName: 'Your Name', yourEmail: 'Your Email (optional)', doctor: 'Doctor', reason: 'Reason (optional)', date: 'Date', time: 'Time', book: 'Book Appointment', booked: 'Appointment booked successfully!', lang: 'हिंदी' } }, hi: { translation: { title: 'एआई हॉस्पिटल रिसेप्शनिस्ट', subtitle: 'चैट से अपॉइंटमेंट बुक करें', yourName: 'आपका नाम', yourEmail: 'आपका ईमेल (वैकल्पिक)', doctor: 'डॉक्टर', reason: 'कारण (वैकल्पिक)', date: 'तारीख', time: 'समय', book: 'अपॉइंटमेंट बुक करें', booked: 'अपॉइंटमेंट सफलतापूर्वक बुक हुआ!', lang: 'English' } } };

i18n.use(initReactI18next).init({ resources, lng: 'en', interpolation: { escapeValue: false } });
export default i18n;
