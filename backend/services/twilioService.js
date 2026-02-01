const twilio = require('twilio');

// Twilio credentials
const accountSid = 'AC8fc74cfe0183b936d8fcc14d88ead8d0';
const authToken = 'f4d785e90c4d238de81252f0902388ff';
const whatsappFrom = 'whatsapp:+14155238886';
const contentSid = 'HXb5b62575e6e4ff6129ad7c8efe1f983e';
// For SMS, you need a Twilio phone number. Get one from: https://www.twilio.com/console/phone-numbers
// If you have a Twilio phone number, replace this. Otherwise, SMS will use WhatsApp as fallback
const smsFrom = '+14155238886'; // Replace with your Twilio phone number for SMS

// Initialize Twilio client
const client = twilio(accountSid, authToken);

/**
 * Format phone number to E.164 format for Twilio
 * @param {string} phone - Phone number (can be in various formats)
 * @returns {string} - Formatted phone number
 */
const formatPhoneNumber = (phone) => {
  if (!phone) return null;
  
  // Remove all non-digit characters
  let cleaned = phone.replace(/\D/g, '');
  
  // If it starts with 0, remove it
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  
  // If it's an Indian number (starts with 91), add + prefix
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return `+${cleaned}`;
  }
  
  // If it's a 10-digit number, assume it's Indian and add +91
  if (cleaned.length === 10) {
    return `+91${cleaned}`;
  }
  
  // If it already has country code, add +
  if (cleaned.length > 10) {
    return `+${cleaned}`;
  }
  
  return null;
};

/**
 * Send WhatsApp message using plain text (fallback method)
 * @param {string} toPhone - Recipient phone number
 * @param {string} messageBody - Message text
 * @returns {Promise} - Twilio message response
 */
const sendWhatsAppPlainText = async (toPhone, messageBody) => {
  try {
    const formattedPhone = formatPhoneNumber(toPhone);
    
    if (!formattedPhone) {
      console.error('❌ Invalid phone number for WhatsApp:', toPhone);
      return null;
    }
    
    const whatsappTo = `whatsapp:${formattedPhone}`;
    
    console.log('📱 Attempting to send WhatsApp plain text message:');
    console.log('   From:', whatsappFrom);
    console.log('   To:', whatsappTo);
    console.log('   Message:', messageBody.substring(0, 50) + '...');
    
    const message = await client.messages.create({
      from: whatsappFrom,
      body: messageBody,
      to: whatsappTo
    });
    
    console.log('✅ WhatsApp plain text message sent successfully!');
    console.log('   Message SID:', message.sid);
    console.log('   Status:', message.status);
    return message;
  } catch (error) {
    console.error('❌ Error sending WhatsApp plain text message:');
    console.error('   Error Code:', error.code);
    console.error('   Error Message:', error.message);
    return null;
  }
};

/**
 * Send WhatsApp message using Twilio Content API
 * @param {string} toPhone - Recipient phone number
 * @param {Object} variables - Variables to replace in the template
 * @param {string} fallbackMessage - Fallback plain text message if Content API fails
 * @returns {Promise} - Twilio message response
 */
const sendWhatsAppMessage = async (toPhone, variables = {}, fallbackMessage = null) => {
  try {
    const formattedPhone = formatPhoneNumber(toPhone);
    
    if (!formattedPhone) {
      console.error('❌ Invalid phone number for WhatsApp:', toPhone);
      return null;
    }
    
    const whatsappTo = `whatsapp:${formattedPhone}`;
    
    console.log('📱 Attempting to send WhatsApp message:');
    console.log('   From:', whatsappFrom);
    console.log('   To:', whatsappTo);
    console.log('   Content SID:', contentSid);
    console.log('   Variables:', variables);
    console.log('   ⚠️ NOTE: If recipient hasn\'t opted in to WhatsApp sandbox, message will fail.');
    console.log('   📱 To opt-in, send "join <keyword>" to +1 415 523 8886');
    console.log('   📱 Check Twilio Console → Messaging → Try it out for your sandbox keyword');
    
    // Convert variables object to JSON string format expected by Twilio
    const contentVariables = JSON.stringify(variables);
    
    const message = await client.messages.create({
      from: whatsappFrom,
      contentSid: contentSid,
      contentVariables: contentVariables,
      to: whatsappTo
    });
    
    console.log('✅ WhatsApp message sent successfully!');
    console.log('   Message SID:', message.sid);
    console.log('   Status:', message.status);
    
    // Check message status after a short delay
    setTimeout(async () => {
      try {
        const statusCheck = await client.messages(message.sid).fetch();
        console.log('📊 Message Status Check:');
        console.log('   Current Status:', statusCheck.status);
        console.log('   Error Code:', statusCheck.errorCode || 'None');
        console.log('   Error Message:', statusCheck.errorMessage || 'None');
        
        if (statusCheck.status === 'failed') {
          console.warn('⚠️ WhatsApp message delivery failed!');
          if (statusCheck.errorCode === 63007) {
            console.warn('   ⚠️ RECIPIENT NOT OPTED IN TO WHATSAPP SANDBOX');
            console.warn('   📱 Solution: The recipient must send a message to join the sandbox first.');
            console.warn('   📱 Send this message to +1 415 523 8886: join <your-sandbox-keyword>');
            console.warn('   📱 Check your Twilio Console → Messaging → Try it out → Send a WhatsApp message');
            console.warn('   📱 Find your sandbox keyword there (usually a word like "join" or similar)');
          } else if (statusCheck.errorCode === 63016) {
            console.warn('   ⚠️ UNSUPPORTED CONTENT TYPE');
            console.warn('   📱 The Content Template might not be approved or might have issues.');
            console.warn('   📱 Check your Twilio Console → Content → Templates');
          }
        } else if (statusCheck.status === 'delivered') {
          console.log('   ✅ Message delivered successfully!');
        } else if (statusCheck.status === 'sent') {
          console.log('   📤 Message sent, waiting for delivery...');
        }
      } catch (statusError) {
        console.error('   ❌ Could not check message status:', statusError.message);
      }
    }, 2000); // Check after 2 seconds
    
    return message;
  } catch (error) {
    console.error('❌ Error sending WhatsApp message via Content API:');
    console.error('   Error Code:', error.code);
    console.error('   Error Message:', error.message);
    console.error('   More Info:', error.moreInfo);
    console.error('   Status:', error.status);
    
    // Try fallback plain text message if Content API fails
    if (fallbackMessage) {
      console.log('🔄 Attempting fallback plain text WhatsApp message...');
      try {
        const fallbackResult = await sendWhatsAppPlainText(toPhone, fallbackMessage);
        if (fallbackResult) {
          console.log('✅ Fallback WhatsApp message sent successfully!');
          return fallbackResult;
        }
      } catch (fallbackError) {
        console.error('❌ Fallback WhatsApp message also failed:', fallbackError.message);
      }
    }
    
    if (error.stack) {
      console.error('   Stack:', error.stack);
    }
    return null;
  }
};

/**
 * Send SMS message using Twilio
 * @param {string} toPhone - Recipient phone number
 * @param {string} messageBody - SMS message text
 * @returns {Promise} - Twilio message response
 */
const sendSMS = async (toPhone, messageBody) => {
  try {
    const formattedPhone = formatPhoneNumber(toPhone);
    
    if (!formattedPhone) {
      console.error('❌ Invalid phone number for SMS:', toPhone);
      return null;
    }
    
    console.log('📱 Attempting to send SMS:');
    console.log('   From:', smsFrom);
    console.log('   To:', formattedPhone);
    console.log('   Message:', messageBody.substring(0, 50) + '...');
    
    try {
      const message = await client.messages.create({
        body: messageBody,
        from: smsFrom,
        to: formattedPhone
      });
      
      console.log('✅ SMS sent successfully!');
      console.log('   Message SID:', message.sid);
      console.log('   Status:', message.status);
      return message;
    } catch (smsError) {
      console.error('❌ SMS Error Details:');
      console.error('   Error Code:', smsError.code);
      console.error('   Error Message:', smsError.message);
      console.error('   More Info:', smsError.moreInfo);
      
      // If it's a number mismatch error, provide helpful instructions
      if (smsError.code === 21660 || smsError.code === 21211) {
        console.warn('⚠️ SMS failed - The "from" number is not verified for SMS.');
        console.warn('   Solution: Get a Twilio phone number from: https://www.twilio.com/console/phone-numbers');
        console.warn('   Then update smsFrom in twilioService.js with your Twilio phone number.');
        console.warn('   WhatsApp notifications are still working!');
        return null;
      }
      
      // For other errors, try to provide more context
      if (smsError.code === 21211) {
        console.error('   The "To" phone number is invalid. Please check the phone number format.');
      }
      
      throw smsError; // Re-throw if it's a different error
    }
  } catch (error) {
    console.error('❌ Error sending SMS:', error.message);
    console.error('   Error Code:', error.code);
    // Don't fail the whole process if SMS fails
    return null;
  }
};

/**
 * Send login notification via WhatsApp and SMS
 * @param {string} phone - User phone number
 * @param {string} userName - User name
 * @returns {Promise} - Results of both messages
 */
const sendLoginNotification = async (phone, userName) => {
  if (!phone || phone === '000000') {
    console.log('No valid phone number provided for login notification');
    return { whatsapp: null, sms: null };
  }
  
  const whatsappVariables = {
    "1": userName || "User",
    "2": new Date().toLocaleString('en-IN', { 
      dateStyle: 'medium', 
      timeStyle: 'short' 
    })
  };
  
  const smsBody = `Hello ${userName || 'User'}! 👋\n\nYou have successfully logged into Prescripto. Welcome back!\n\nTime: ${new Date().toLocaleString('en-IN')}\n\nThank you for using Prescripto - Your Health, Our Priority.`;
  
  const whatsappResult = await sendWhatsAppMessage(phone, whatsappVariables);
  const smsResult = await sendSMS(phone, smsBody);
  
  return { whatsapp: whatsappResult, sms: smsResult };
};

/**
 * Send appointment booking notification via WhatsApp and SMS
 * @param {string} phone - User phone number
 * @param {Object} appointmentData - Appointment details
 * @returns {Promise} - Results of both messages
 */
const sendAppointmentBookingNotification = async (phone, appointmentData) => {
  console.log('🔔 Starting appointment booking notification...');
  console.log('   Phone:', phone);
  console.log('   Appointment Data:', appointmentData);
  
  if (!phone || phone === '000000') {
    console.log('⚠️ No valid phone number provided for appointment booking notification');
    return { whatsapp: null, sms: null };
  }
  
  const { userName, doctorName, speciality, slotDate, slotTime, fees } = appointmentData;
  
  // Format date
  const [day, month, year] = slotDate.split('_');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedDate = `${day} ${monthNames[parseInt(month) - 1]} ${year}`;
  
  const whatsappVariables = {
    "1": formattedDate,
    "2": slotTime
  };
  
  console.log('   WhatsApp Variables:', whatsappVariables);
  
  const smsBody = `✅ Appointment Confirmed!\n\nHello ${userName},\n\nYour appointment has been successfully booked.\n\n👨‍⚕️ Doctor: Dr. ${doctorName}\n🏥 Speciality: ${speciality}\n📅 Date: ${formattedDate}\n⏰ Time: ${slotTime}\n💰 Fee: $${fees}\n\nPlease arrive 10 minutes before your scheduled time.\n\nThank you for using Prescripto!`;
  
  // Fallback WhatsApp message in case Content API fails
  const whatsappFallback = `✅ Appointment Confirmed!\n\nHello ${userName},\n\nYour appointment has been successfully booked.\n\n👨‍⚕️ Doctor: Dr. ${doctorName}\n🏥 Speciality: ${speciality}\n📅 Date: ${formattedDate}\n⏰ Time: ${slotTime}\n💰 Fee: $${fees}\n\nPlease arrive 10 minutes before your scheduled time.\n\nThank you for using Prescripto!`;
  
  const whatsappResult = await sendWhatsAppMessage(phone, whatsappVariables, whatsappFallback);
  const smsResult = await sendSMS(phone, smsBody);
  
  console.log('📊 Notification Results:');
  console.log('   WhatsApp:', whatsappResult ? '✅ Sent' : '❌ Failed');
  console.log('   SMS:', smsResult ? '✅ Sent' : '❌ Failed');
  
  return { whatsapp: whatsappResult, sms: smsResult };
};

/**
 * Send appointment cancellation notification via WhatsApp and SMS
 * @param {string} phone - User phone number
 * @param {Object} appointmentData - Appointment details
 * @returns {Promise} - Results of both messages
 */
const sendAppointmentCancellationNotification = async (phone, appointmentData) => {
  if (!phone || phone === '000000') {
    console.log('No valid phone number provided for appointment cancellation notification');
    return { whatsapp: null, sms: null };
  }
  
  const { userName, doctorName, speciality, slotDate, slotTime } = appointmentData;
  
  // Format date
  const [day, month, year] = slotDate.split('_');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedDate = `${day} ${monthNames[parseInt(month) - 1]} ${year}`;
  
  const whatsappVariables = {
    "1": formattedDate,
    "2": slotTime
  };
  
  const smsBody = `❌ Appointment Cancelled\n\nHello ${userName},\n\nYour appointment has been successfully cancelled.\n\n👨‍⚕️ Doctor: Dr. ${doctorName}\n🏥 Speciality: ${speciality}\n📅 Date: ${formattedDate}\n⏰ Time: ${slotTime}\n\nThe slot has been released. You can book a new appointment anytime.\n\nThank you for using Prescripto!`;
  
  const whatsappResult = await sendWhatsAppMessage(phone, whatsappVariables);
  const smsResult = await sendSMS(phone, smsBody);
  
  return { whatsapp: whatsappResult, sms: smsResult };
};

module.exports = {
  sendWhatsAppMessage,
  sendWhatsAppPlainText,
  sendSMS,
  sendLoginNotification,
  sendAppointmentBookingNotification,
  sendAppointmentCancellationNotification,
  formatPhoneNumber
};

