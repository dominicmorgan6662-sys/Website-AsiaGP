import express from 'express';
import nodemailer from 'nodemailer';
import { getDb, saveDb } from '../db.js';

const router = express.Router();

function createTransporter() {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '465'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

router.post('/', async (req, res) => {
  try {
    const { name, email, company, country, products, message } = req.body;

    if (!name?.trim()) return res.status(400).json({ error: 'Name is required' });
    if (!email?.includes('@')) return res.status(400).json({ error: 'Valid email is required' });
    if (!message?.trim()) return res.status(400).json({ error: 'Message is required' });

    const db = await getDb();
    db.run(
      `INSERT INTO contacts (name, email, company, country, products, message) VALUES (?, ?, ?, ?, ?, ?)`,
      [name.trim(), email.trim().toLowerCase(), (company || '').trim(), (country || '').trim(), (products || '').trim(), message.trim()]
    );
    saveDb();

    const result = db.exec('SELECT last_insert_rowid() as id');
    const insertId = result[0]?.values[0][0] || 0;

    const transporter = createTransporter();
    if (transporter) {
      const htmlBody = `
        <h2 style="color:#00D4FF;font-family:Arial,sans-serif;">New Inquiry from Neware Website</h2>
        <table style="font-family:Arial,sans-serif;border-collapse:collapse;width:100%;max-width:600px;">
          <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;font-weight:bold;color:#333;">Name</td><td style="padding:8px;">${name}</td></tr>
          <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;font-weight:bold;color:#333;">Email</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
          <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;font-weight:bold;color:#333;">Company</td><td style="padding:8px;">${company || '-'}</td></tr>
          <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;font-weight:bold;color:#333;">Country</td><td style="padding:8px;">${country || '-'}</td></tr>
          <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;font-weight:bold;color:#333;">Products</td><td style="padding:8px;">${products || '-'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;color:#333;">Message</td><td style="padding:8px;">${message.replace(/\n/g, '<br>')}</td></tr>
        </table>
        <p style="font-family:Arial,sans-serif;color:#666;font-size:12px;margin-top:16px;">
          Submitted: ${new Date().toISOString()} | ID: ${insertId}
        </p>
      `;

      await transporter.sendMail({
        from: `"Neware Website" <${process.env.SMTP_USER}>`,
        to: process.env.SALES_EMAIL || 'chris@batterycyclers.com',
        subject: `[Neware] New Inquiry from ${name}${company ? ` (${company})` : ''}`,
        html: htmlBody,
        replyTo: email,
      });
      console.log(`[Email] Sent notification for contact ID ${insertId}`);
    } else {
      console.log(`[Contact] Saved to DB ID ${insertId} (email not configured)`);
    }

    res.status(201).json({ success: true, message: 'Thank you for your message. We will respond within 24 hours.', id: insertId });
  } catch (err) {
    console.error('[Contact] Error:', err);
    res.status(500).json({ error: 'Failed to submit. Please try again or email us directly.' });
  }
});

export default router;
