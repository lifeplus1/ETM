# Cal.com Setup Guide for New Pricing Structure

## 🎯 **Your Cal.com Event Configuration**

Since you've already created a massage event with 60, 90, 120, and 180-minute options, here's how to optimize it:

### **Option 1: Single Event with Multiple Durations (Current Setup)**

Keep your existing setup and add pricing information to the description.

**Event Description Template:**

```text
Professional therapeutic massage in the comfort of your Tampa Bay area home.

PRICING (per session):
• 60 minutes: $110-130 depending on service
• 90 minutes: $170-190 depending on service  
• 120 minutes: $230-250 depending on service
• 180 minutes: $340-360 depending on service

SERVICES AVAILABLE:
✓ Swedish Massage (relaxation)
✓ Deep Tissue Massage (tension relief)
✓ Sports Massage (athletic recovery)
✓ And more...

Please specify your preferred service type in the booking notes.
```

### **Option 2: Separate Events by Service (Recommended)**

Create individual events for each massage type for clearer pricing.

**Example Events to Create:**

1. **Swedish Massage** - $110/$170/$230/$340
2. **Deep Tissue Massage** - $130/$190/$250/$360
3. **Sports Massage** - $125/$185/$245 (no 180min option)
4. **Relaxation Massage** - $110/$170/$230/$340

---

## ⚡ **Quick Setup Steps**

### **If Keeping Current Single Event:**

1. Edit your existing massage event
2. Update the description with pricing tiers
3. Add service selection instructions
4. Test booking flow

### **If Creating Separate Events:**

1. Duplicate your current event 4-7 times
2. Rename each for specific services
3. Update pricing in each description
4. Remove 180min option from Sports/Lymphatic/Myofascial/Trigger Point
5. Set different base prices if using Stripe integration

---

## 💳 **Stripe Integration Notes**

### **For Single Event:**

- Set base price at $110 (lowest rate)
- Handle price differences through manual invoicing or payment adjustments

### **For Separate Events:**

- Set exact pricing for each service type
- Enable automatic payment processing
- Reduce manual payment handling

---

## 🔗 **Next Steps**

1. **Update your Cal.com events** with new pricing structure
2. **Test the booking flow** with each duration option
3. **Update your .env file** with the final Cal.com URL
4. **Deploy your website** with the new pricing
5. **Launch marketing** with updated rates

---

**Pro Tip**: Consider starting with the single event approach for simplicity, then migrate to separate events once you see which services are most popular!
