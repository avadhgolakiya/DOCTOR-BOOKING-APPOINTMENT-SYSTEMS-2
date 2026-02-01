# WhatsApp Message Not Received? Here's How to Fix It

## Problem
Your WhatsApp messages show status "queued" but you're not receiving them on your phone.

## Common Causes & Solutions

### 1. **WhatsApp Sandbox Opt-In Required** (Most Common)

Twilio WhatsApp uses a **sandbox** for testing. Before you can receive messages, you must **opt-in** to the sandbox.

#### How to Opt-In:

1. **Find your Sandbox Keyword:**
   - Go to [Twilio Console](https://www.twilio.com/console/sms/whatsapp/learn)
   - Look for "Send a WhatsApp message" section
   - Find your **sandbox keyword** (usually a word like "join" or similar)

2. **Send the Opt-In Message:**
   - Open WhatsApp on your phone
   - Send a message to: **+1 415 523 8886**
   - Message format: `join <your-sandbox-keyword>`
   - Example: `join your-keyword`

3. **Wait for Confirmation:**
   - You should receive a confirmation message from Twilio
   - Now you can receive WhatsApp messages!

### 2. **Check Message Status in Twilio Console**

1. Go to [Twilio Console → Messaging → Logs](https://www.twilio.com/console/sms/logs)
2. Find your message by Message SID (from server logs)
3. Check the status:
   - **queued** = Message accepted, waiting to send
   - **sent** = Message sent to WhatsApp
   - **delivered** = Message delivered to recipient ✅
   - **failed** = Message failed (check error code)

### 3. **Common Error Codes**

- **Error 63007**: Recipient not opted in to WhatsApp sandbox
  - **Solution**: Follow step 1 above to opt-in

- **Error 63016**: Unsupported content type
  - **Solution**: Check if your Content Template is approved in Twilio Console

- **Error 21211**: Invalid phone number
  - **Solution**: Check phone number format (should be E.164: +919662137457)

### 4. **Verify Phone Number Format**

Your phone number should be in E.164 format:
- ✅ Correct: `+919662137457`
- ❌ Wrong: `9662137457` (missing country code)
- ❌ Wrong: `919662137457` (missing +)

The code automatically formats it, but double-check in the logs.

### 5. **Check Content Template Approval**

1. Go to [Twilio Console → Content → Templates](https://www.twilio.com/console/content/templates)
2. Find your Content SID: `HXb5b62575e6e4ff6129ad7c8efe1f983e`
3. Check if it's **Approved**
4. If not approved, wait for approval or use plain text fallback

### 6. **Test with Plain Text Message**

If Content API fails, the code automatically tries plain text. Check server logs for:
```
🔄 Attempting fallback plain text WhatsApp message...
✅ Fallback WhatsApp message sent successfully!
```

## Quick Checklist

- [ ] Opted in to WhatsApp sandbox (sent `join <keyword>` to +1 415 523 8886)
- [ ] Phone number is in correct format (+919662137457)
- [ ] Content Template is approved in Twilio Console
- [ ] Checked message status in Twilio Console logs
- [ ] Waited a few minutes (messages can take time to deliver)

## Still Not Working?

1. **Check Twilio Console Logs:**
   - Go to [Messaging → Logs](https://www.twilio.com/console/sms/logs)
   - Find your message and check the error details

2. **Try Plain Text:**
   - The code has a fallback that sends plain text if Content API fails
   - Check server logs to see if fallback was used

3. **Contact Twilio Support:**
   - If everything looks correct but still not working
   - Go to [Twilio Support](https://support.twilio.com/)

## Current Status

Based on your logs:
- ✅ **Message sent successfully** (status: queued)
- ⚠️ **Likely issue**: Recipient not opted in to WhatsApp sandbox
- 📱 **Action needed**: Send `join <keyword>` to +1 415 523 8886

## Production Setup

For production, you'll need to:
1. Get your WhatsApp Business Account approved
2. Use approved Content Templates
3. Recipients don't need to opt-in (only for sandbox)

