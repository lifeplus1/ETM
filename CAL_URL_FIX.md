# Cal.com URL Redirect Issue - FIXED ✅

## Problem

You were getting redirected to a malformed URL: `https://cal.com/https:/cal.com/elevate-therapeutic-massage`

## Root Cause

The Cal.com embed widget's `data-cal-link` attribute expects only the **username** (like `elevate-therapeutic-massage`), but we were providing the **full URL** (`https://cal.com/elevate-therapeutic-massage`).

Cal.com was then prepending its own domain to what it thought was a username, creating the malformed double URL.

## Solution Applied

### 1. Fixed the URL Processing

Updated the Booking component to extract just the username:

```typescript
// Get the booking URL from environment variables and extract username
const rawBookingUrl = import.meta.env.VITE_BOOKING_URL || 'elevate-therapeutic-massage';
// Extract just the username part if it's a full URL
const bookingUrl = rawBookingUrl.includes('cal.com/') 
  ? rawBookingUrl.split('cal.com/')[1] 
  : rawBookingUrl;
```

### 2. Updated Environment Variables

- **`.env`**: Changed from `https://cal.com/elevate-therapeutic-massage` to just `elevate-therapeutic-massage`
- **`.env.example`**: Updated with clear documentation about username-only format

### 3. Maintained Backward Compatibility

The code now handles both formats:

- ✅ Full URL: `https://cal.com/username` → extracts `username`  
- ✅ Username only: `username` → uses as-is

## Result

Now the Cal.com embed will correctly use:

- **data-cal-link**: `elevate-therapeutic-massage` (username only)
- **Fallback link**: `https://cal.com/elevate-therapeutic-massage` (full URL)

## Testing

The fix is live at <http://localhost:5174/booking> - the booking widget should now:

- Load correctly without redirect issues
- Display your actual Cal.com calendar
- Allow direct booking without malformed URLs

---

**Status**: Fixed and Ready ✅  
**Impact**: Critical - Resolves broken booking functionality
