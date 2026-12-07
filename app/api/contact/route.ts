import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim(); const email = String(body.email || '').trim(); const message = String(body.message || '').trim();
    if (!name || !email || !message || message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Please provide a valid name, email and message.' }, { status: 400 });
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'The contact email service is not configured yet. Please email Ifrah directly at naeemifra67@gmail.com.' }, { status: 503 });
    const to = process.env.CONTACT_TO || 'naeemifra67@gmail.com'; const from = process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Portfolio enquiry from ${name}`, text: `Name: ${name}\nEmail: ${email}\n\n${message}` }) });
    if (!response.ok) return NextResponse.json({ error: 'Message could not be sent right now. Please email directly.' }, { status: 502 });
    return NextResponse.json({ ok: true, message: 'Thanks — your message has been sent.' });
  } catch { return NextResponse.json({ error: 'Invalid request. Please try again.' }, { status: 400 }); }
}
