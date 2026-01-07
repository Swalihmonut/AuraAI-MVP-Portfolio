# Web3Forms Setup Guide

## Quick Setup

1. **Get Your Access Key**

   Visit [Web3Forms](https://web3forms.com/) and:
   - Enter your email address
   - Click "Get Your Access Key"
   - Copy the access key you receive

2. **Add to Environment Variables**

   Create or update your `.env.local` file in the root directory:

   ```bash
   WEB3FORMS_ACCESS_KEY=your_access_key_here
   ```

   Example:
   ```
   WEB3FORMS_ACCESS_KEY=a1b2c3d4-e5f6-7890-abcd-ef1234567890
   ```

3. **That's It!**

   The contact form will now send emails to the email address you registered with Web3Forms.

## How It Works

- Web3Forms is a free service that handles email delivery
- No backend email server setup required
- Simply send a POST request with your access key
- Emails are delivered to the address you registered
- Free tier includes 250 submissions per month

## Features

- ✅ No email server configuration needed
- ✅ Free tier available (250 submissions/month)
- ✅ Spam protection built-in
- ✅ Simple API integration
- ✅ Reliable email delivery

## Alternative Services

If you prefer other options:

1. **Formspree** - https://formspree.io/
2. **EmailJS** - https://www.emailjs.com/
3. **SendGrid** - https://sendgrid.com/ (requires more setup)

Web3Forms is recommended for simplicity and ease of setup.

