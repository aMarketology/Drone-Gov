import { NextResponse } from 'next/server'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const INQUIRY_LABELS: Record<string, string> = {
  general: 'General Inquiry',
  quote: 'Request a Quote',
  'custom-payload': 'Custom Payload Integration',
  sales: 'Sales',
  support: 'Technical Support',
  partnership: 'Partnership',
  other: 'Other',
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { inquiryType, companyName, companyAddress, name, email, phone, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY
    if (!RESEND_API_KEY) {
      console.error('Missing RESEND_API_KEY environment variable')
      return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 })
    }

    const from = process.env.CONTACT_FROM_EMAIL || 'Resolute ISR <info@amarketology.com>'
    const to = process.env.CONTACT_TO_EMAIL || 'info@resoluteisr.com'
    const bcc = process.env.CONTACT_BCC_EMAIL || 'max@amarketology.com'

    const inquiryLabel = INQUIRY_LABELS[inquiryType] || inquiryType || 'General'

    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #414042; padding: 20px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-weight: 300; letter-spacing: 2px;">RESOLUTE ISR</h1>
          <div style="width: 40px; height: 3px; background-color: #ee3124; margin: 10px auto;"></div>
        </div>
        <div style="padding: 30px; background-color: #f9f9f9;">
          <h2 style="color: #414042; border-bottom: 2px solid #ee3124; padding-bottom: 10px;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #414042; width: 140px;">Inquiry Type:</td><td style="padding: 8px 0; color: #666;">${escapeHtml(String(inquiryLabel))}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #414042;">Name:</td><td style="padding: 8px 0; color: #666;">${escapeHtml(String(name))}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #414042;">Email:</td><td style="padding: 8px 0; color: #666;">${escapeHtml(String(email))}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #414042;">Phone:</td><td style="padding: 8px 0; color: #666;">${escapeHtml(String(phone || 'Not provided'))}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #414042;">Company:</td><td style="padding: 8px 0; color: #666;">${escapeHtml(String(companyName || 'Not provided'))}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #414042;">Address:</td><td style="padding: 8px 0; color: #666;">${escapeHtml(String(companyAddress || 'Not provided'))}</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 15px; background-color: #ffffff; border-left: 3px solid #ee3124;">
            <p style="font-weight: bold; color: #414042; margin: 0 0 8px 0;">Message:</p>
            <p style="color: #666; margin: 0; white-space: pre-wrap;">${escapeHtml(String(message))}</p>
          </div>
        </div>
        <div style="background-color: #414042; padding: 15px; text-align: center;">
          <p style="color: #999; font-size: 12px; margin: 0;">Resolute ISR &mdash; Contact Form Submission</p>
        </div>
      </div>
    `

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        bcc: bcc ? [bcc] : undefined,
        reply_to: email,
        subject: `New Contact Form Submission - ${inquiryLabel}`,
        html: emailContent,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Resend API error:', response.status, errorData)
      return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 })
    }

    const data = await response.json()
    return NextResponse.json({ success: true, id: data.id })
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 })
  }
}
