import { getTwilioClient, getTwilioFromPhoneNumber } from './twilio';
import type { Booking, Service } from '@shared/schema';

const BUSINESS_PHONE = '+16507221748';
const BUSINESS_EMAIL = 'jonajha@nisargveda.com';

export interface BookingNotificationData {
  booking: Booking;
  service: Service;
}

export async function sendBookingConfirmationToClient(data: BookingNotificationData): Promise<boolean> {
  try {
    const client = await getTwilioClient();
    const fromPhone = await getTwilioFromPhoneNumber();
    
    if (!fromPhone) {
      throw new Error('Twilio phone number not configured');
    }
    
    console.log(`📱 Sending confirmation SMS to ${data.booking.clientName} at ${data.booking.clientPhone}`);
    
    const message = `Hello ${data.booking.clientName}! Your booking for ${data.service.name} is confirmed for ${new Date(data.booking.date).toLocaleDateString()} at ${data.booking.time}. NisargVEDA - Where Nature Heals. Questions? Call us at ${BUSINESS_PHONE}`;
    
    await client.messages.create({
      body: message,
      from: fromPhone,
      to: data.booking.clientPhone,
    });
    
    console.log(`✓ Confirmation SMS sent successfully to ${data.booking.clientName} at ${data.booking.clientPhone}`);
    return true;
  } catch (error) {
    console.error(`✗ Failed to send confirmation SMS to ${data.booking.clientName} at ${data.booking.clientPhone}:`, error);
    return false;
  }
}

export async function sendBookingNotificationToBusiness(data: BookingNotificationData): Promise<boolean> {
  try {
    const client = await getTwilioClient();
    const fromPhone = await getTwilioFromPhoneNumber();
    
    if (!fromPhone) {
      throw new Error('Twilio phone number not configured');
    }
    
    console.log(`📱 Sending business notification to ${BUSINESS_PHONE}`);
    
    const message = `New Booking Alert!\nService: ${data.service.name}\nClient: ${data.booking.clientName}\nPhone: ${data.booking.clientPhone}\nEmail: ${data.booking.clientEmail}\nDate: ${new Date(data.booking.date).toLocaleDateString()}\nTime: ${data.booking.time}`;
    
    await client.messages.create({
      body: message,
      from: fromPhone,
      to: BUSINESS_PHONE,
    });
    
    console.log(`✓ Business notification SMS sent successfully to: ${BUSINESS_PHONE}`);
    return true;
  } catch (error) {
    console.error(`✗ Failed to send business notification SMS to ${BUSINESS_PHONE}:`, error);
    if (error instanceof Error && error.message.includes('unverified')) {
      console.error(`⚠️  IMPORTANT: The business phone number ${BUSINESS_PHONE} must be verified in your Twilio account.`);
      console.error(`   Visit https://www.twilio.com/console/phone-numbers/verified to verify it.`);
    }
    return false;
  }
}

export async function send24HourReminder(data: BookingNotificationData): Promise<boolean> {
  try {
    const client = await getTwilioClient();
    const fromPhone = await getTwilioFromPhoneNumber();
    
    if (!fromPhone) {
      throw new Error('Twilio phone number not configured');
    }
    
    const message = `Reminder: Your ${data.service.name} appointment at NisargVEDA is tomorrow at ${data.booking.time}. We look forward to seeing you! Questions? Call ${BUSINESS_PHONE}`;
    
    await client.messages.create({
      body: message,
      from: fromPhone,
      to: data.booking.clientPhone,
    });
    
    console.log(`✓ 24-hour reminder sent to client: ${data.booking.clientPhone}`);
    return true;
  } catch (error) {
    console.error('✗ Failed to send 24-hour reminder:', error);
    return false;
  }
}

export async function send3HourReminder(data: BookingNotificationData): Promise<boolean> {
  try {
    const client = await getTwilioClient();
    const fromPhone = await getTwilioFromPhoneNumber();
    
    if (!fromPhone) {
      throw new Error('Twilio phone number not configured');
    }
    
    const message = `Reminder: Your ${data.service.name} appointment at NisargVEDA is in 3 hours at ${data.booking.time}. See you soon at 34252 Pinnacles Dr, Union City, CA 94587!`;
    
    await client.messages.create({
      body: message,
      from: fromPhone,
      to: data.booking.clientPhone,
    });
    
    console.log(`✓ 3-hour reminder sent to client: ${data.booking.clientPhone}`);
    return true;
  } catch (error) {
    console.error('✗ Failed to send 3-hour reminder:', error);
    return false;
  }
}

export function scheduleReminders(data: BookingNotificationData): void {
  const bookingDateTime = new Date(`${data.booking.date}T${data.booking.time}`);
  const now = new Date();
  
  const timeTo24Hours = bookingDateTime.getTime() - now.getTime() - (24 * 60 * 60 * 1000);
  const timeTo3Hours = bookingDateTime.getTime() - now.getTime() - (3 * 60 * 60 * 1000);
  
  // Schedule 24-hour reminder only if booking is more than 24 hours away
  if (timeTo24Hours > 0 && timeTo24Hours < (30 * 24 * 60 * 60 * 1000)) {
    setTimeout(async () => {
      await send24HourReminder(data);
    }, timeTo24Hours);
    console.log(`✓ 24-hour reminder scheduled for ${new Date(now.getTime() + timeTo24Hours).toLocaleString()}`);
  }
  
  // Schedule 3-hour reminder only if booking is more than 3 hours away
  if (timeTo3Hours > 0 && timeTo3Hours < (30 * 24 * 60 * 60 * 1000)) {
    setTimeout(async () => {
      await send3HourReminder(data);
    }, timeTo3Hours);
    console.log(`✓ 3-hour reminder scheduled for ${new Date(now.getTime() + timeTo3Hours).toLocaleString()}`);
  }
}
