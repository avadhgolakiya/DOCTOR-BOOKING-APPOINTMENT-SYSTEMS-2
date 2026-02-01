# How to Fix SMS Notifications

## Problem
SMS is not being sent because the "from" phone number (`+14155238886`) is not verified for SMS in your Twilio account.

## Solution

### Step 1: Get a Twilio Phone Number

1. Go to [Twilio Console](https://www.twilio.com/console/phone-numbers)
2. Click on "Phone Numbers" → "Manage" → "Buy a number"
3. Select your country (or any country that supports SMS)
4. Choose a phone number
5. Complete the purchase (you'll get a free trial number)

### Step 2: Update the Code

Once you have a Twilio phone number, update `backend/services/twilioService.js`:

```javascript
// Replace this line:
const smsFrom = '+14155238886'; // Replace with your Twilio phone number for SMS

// With your new Twilio phone number:
const smsFrom = '+1234567890'; // Your Twilio phone number
```

### Step 3: Test

After updating, try booking an appointment again. You should see:
```
✅ SMS sent successfully!
   Message SID: SMxxxxx
   Status: queued
```

## Alternative: Use WhatsApp Only

If you don't want to purchase a Twilio phone number, you can disable SMS and only use WhatsApp (which is already working). The WhatsApp notifications are working perfectly!

## Current Status

- ✅ **WhatsApp**: Working perfectly
- ❌ **SMS**: Needs a Twilio phone number

The code will continue to work even if SMS fails - WhatsApp notifications will still be sent.

