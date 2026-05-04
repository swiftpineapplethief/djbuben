// api/book.js  –  Vercel Serverless Function
// Uses Resend to email booking requests to you
// 
// SETUP:
//   1. npm install resend
//   2. In Vercel dashboard → Settings → Environment Variables, add:
//      RESEND_API_KEY  = re_xxxxxxxxxxxx   (your Resend API key)
//      CONTACT_EMAIL   = you@yourdomain.com (where requests land)
//      FROM_EMAIL      = noreply@yourdomain.com (must be a verified Resend domain)

import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const {
    name, email, phone,
    eventDate, eventTime,
    venue, eventType, budget,
  } = req.body;

  // Basic validation
  if (!name || !email || !eventDate || !venue || !eventType) {
    return res.status(400).json({ message: 'Missing required fields.' });
  }

  // ── PLACEHOLDER: swap the block below once you add your Resend key ──
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'PLACEHOLDER') {
    console.log('Booking request received (Resend not configured):', req.body);
    return res.status(200).json({ message: 'Received (email not sent – add RESEND_API_KEY)' });
  }
  // ────────────────────────────────────────────────────────────────────

  const resend = new Resend(process.env.RESEND_API_KEY);

  const html = `
    <h2>New Booking Request – DJ Buben</h2>
    <table style="border-collapse:collapse;width:100%;font-family:sans-serif;">
      <tr><td style="padding:8px;font-weight:bold;width:140px;">Name</td><td style="padding:8px;">${name}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Email</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Phone</td><td style="padding:8px;">${phone || '—'}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Event Date</td><td style="padding:8px;">${eventDate}${eventTime ? ' at ' + eventTime : ''}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Venue</td><td style="padding:8px;">${venue}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Event Type</td><td style="padding:8px;">${eventType}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Budget</td><td style="padding:8px;">${budget || '—'}</td></tr>
    </table>
  `;

  try {
    await resend.emails.send({
      from: process.env.FROM_EMAIL || 'noreply@example.com',
      to: process.env.CONTACT_EMAIL || 'you@example.com',
      replyTo: email,
      subject: `Booking Request from ${name} – ${eventDate}`,
      html,
    });

    return res.status(200).json({ message: 'Sent' });
  } catch (err) {
    console.error('Resend error:', err);
    return res.status(500).json({ message: 'Failed to send email.' });
  }
}
