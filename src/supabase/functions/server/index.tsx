import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Contact form submission endpoint
app.post('/make-server-e0c79b12/contact', async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, phone, company, service, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return c.json({ error: 'Name, email, and message are required' }, 400);
    }

    // Create a unique ID for this submission
    const submissionId = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const timestamp = new Date().toISOString();

    // Store in database
    const contactData = {
      id: submissionId,
      name,
      email,
      phone: phone || '',
      company: company || '',
      service: service || '',
      message,
      timestamp,
      status: 'new'
    };

    await kv.set(submissionId, contactData);

    // Send email notification
    try {
      const emailApiKey = Deno.env.get('EMAIL_API_KEY');
      const recipientEmail = Deno.env.get('RECIPIENT_EMAIL');
      
      if (emailApiKey && recipientEmail) {
        // Using Resend API for email notifications
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${emailApiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: 'notifications@resend.dev',
            to: recipientEmail,
            subject: `New Contact Form Submission from ${name}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
              <p><strong>Company:</strong> ${company || 'Not provided'}</p>
              <p><strong>Service Interested:</strong> ${service || 'Not specified'}</p>
              <p><strong>Message:</strong></p>
              <p>${message}</p>
              <p><strong>Submitted at:</strong> ${timestamp}</p>
            `
          })
        });

        if (!emailResponse.ok) {
          console.log(`Email notification error: ${await emailResponse.text()}`);
        }
      } else {
        console.log('Email API key or recipient email not configured. Skipping email notification.');
      }
    } catch (emailError) {
      console.log(`Error sending email notification: ${emailError}`);
    }

    // Send SMS notification
    try {
      const twilioAccountSid = Deno.env.get('TWILIO_ACCOUNT_SID');
      const twilioAuthToken = Deno.env.get('TWILIO_AUTH_TOKEN');
      const twilioPhoneNumber = Deno.env.get('TWILIO_PHONE_NUMBER');
      const recipientPhone = Deno.env.get('RECIPIENT_PHONE');

      if (twilioAccountSid && twilioAuthToken && twilioPhoneNumber && recipientPhone) {
        const smsBody = `New contact form submission from ${name} (${email}). Service: ${service || 'Not specified'}. Message: ${message.substring(0, 100)}...`;
        
        const smsResponse = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${twilioAccountSid}/Messages.json`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Basic ${btoa(`${twilioAccountSid}:${twilioAuthToken}`)}`,
              'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
              To: recipientPhone,
              From: twilioPhoneNumber,
              Body: smsBody
            })
          }
        );

        if (!smsResponse.ok) {
          console.log(`SMS notification error: ${await smsResponse.text()}`);
        }
      } else {
        console.log('Twilio credentials not configured. Skipping SMS notification.');
      }
    } catch (smsError) {
      console.log(`Error sending SMS notification: ${smsError}`);
    }

    return c.json({ 
      success: true, 
      message: 'Contact form submitted successfully',
      submissionId 
    });

  } catch (error) {
    console.log(`Error processing contact form submission: ${error}`);
    return c.json({ error: 'Failed to process contact form submission' }, 500);
  }
});

// Get all contact submissions (for admin purposes)
app.get('/make-server-e0c79b12/contacts', async (c) => {
  try {
    const contacts = await kv.getByPrefix('contact_');
    // Sort by timestamp descending
    contacts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return c.json({ success: true, contacts });
  } catch (error) {
    console.log(`Error retrieving contact submissions: ${error}`);
    return c.json({ error: 'Failed to retrieve contact submissions' }, 500);
  }
});

// Health check endpoint
app.get('/make-server-e0c79b12/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);
