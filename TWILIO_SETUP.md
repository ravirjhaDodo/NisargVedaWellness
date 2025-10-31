# Twilio SMS Notifications Setup

## Current Status
✓ SMS notifications are configured and working for **client confirmations**  
✗ Business notifications are failing because your phone number is **unverified** in Twilio

## Issue
Your business phone number `+16507221748` is not verified in your Twilio trial account. Twilio trial accounts can only send SMS to verified phone numbers.

## How to Fix This

### Option 1: Verify Your Business Phone Number (FREE - for trial accounts)
1. Go to https://www.twilio.com/console/phone-numbers/verified
2. Click **"Add a new number"** or **"Verify a Number"**
3. Enter your business phone: `+16507221748`
4. Twilio will send you a verification code
5. Enter the code to complete verification

### Option 2: Upgrade to a Paid Twilio Account (Recommended for Production)
1. Go to https://www.twilio.com/console/billing
2. Add payment information
3. Upgrade your account
4. Once upgraded, you can send SMS to any number without verification

## What Works Now
- ✓ Client confirmation SMS (sent to customer's phone number)
- ✓ Automated reminders (24-hour and 3-hour before appointment)
- ✓ Booking creation and database storage
- ✓ Admin dashboard to view bookings

## What Needs the Fix
- ✗ Business notification SMS (you won't receive booking alerts until phone is verified)

## Testing
After verifying your phone number:
1. Create a test booking on your website
2. Check the server logs - you should see:
   ```
   ✓ Confirmation SMS sent successfully to [customer name] at [phone]
   ✓ Business notification SMS sent successfully to: +16507221748
   ```
3. You should receive an SMS with the new booking details

## Alternative: Use a Different Phone Number
If you prefer to receive notifications at a different number:
1. Verify that number in Twilio first
2. Update `BUSINESS_PHONE` in `server/lib/notifications.ts`
3. Restart the application

## Questions?
Contact Twilio support at https://support.twilio.com
