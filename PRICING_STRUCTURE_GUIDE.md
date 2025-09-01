# Pricing Structure Guide

## Elevate Therapeutic Massage - Updated September 1, 2025

## 📊 **New Standardized Pricing Model**

### **Pricing Philosophy**

- **Base Rate**: ~$2 per minute
- **Service Variations**: $1.80 - $2.10 per minute depending on technique complexity
- **Multiple Duration Options**: 60, 90, 120, and 180 minutes available

### **Duration & Pricing Breakdown**

| Duration | Base Rate | Premium Rate |
|----------|-----------|--------------|
| 60 min   | $110      | $130         |
| 90 min   | $170      | $190         |
| 120 min  | $230      | $250         |
| 180 min  | $340      | $360         |

---

## 🏷️ **Service-Specific Pricing**

### **Standard Rate Services ($110 base)**

- **Swedish Massage**: $110/$170/$230/$340
- **Relaxation Massage**: $110/$170/$230/$340

### **Mid-Tier Services ($120-125 base)**

- **Lymphatic Drainage**: $120/$180/$240 (no 180min)
- **Sports Massage**: $125/$185/$245 (no 180min)
- **Trigger Point Therapy**: $125/$185/$245 (no 180min)

### **Premium Services ($130 base)**

- **Deep Tissue Massage**: $130/$190/$250/$360
- **Myofascial Release**: $130/$190/$250 (no 180min)

---

## 🎯 **Cal.com Integration**

### **Event Types to Create**

1. **Swedish Massage** - All durations
2. **Deep Tissue Massage** - All durations  
3. **Sports Massage** - 60/90/120 min
4. **Lymphatic Drainage** - 60/90/120 min
5. **Myofascial Release** - 60/90/120 min
6. **Trigger Point Therapy** - 60/90/120 min
7. **Relaxation Massage** - All durations

### **Cal.com Setup Instructions**

1. Create separate event types for each service
2. Set duration options within each event type
3. Include pricing in event descriptions
4. Set up payment integration with Stripe

---

## 💰 **Revenue Impact Analysis**

### **Previous vs New Pricing**

| Service Type | Old 60min | New 60min | Increase |
|--------------|-----------|-----------|----------|
| Swedish      | $100      | $110      | +$10     |
| Deep Tissue  | $120      | $130      | +$10     |
| Relaxation   | $95       | $110      | +$15     |
| Sports       | $115      | $125      | +$10     |

### **New Revenue Opportunities**

- **120min sessions**: $230-250 (new offering)
- **180min sessions**: $340-360 (premium wellness packages)
- **Average session value increase**: ~$10-15 per existing booking

---

## 📈 **Marketing Considerations**

### **Value Propositions**

- "Transparent, per-minute pricing"
- "Flexible session lengths to fit your needs"
- "Premium therapeutic results at competitive rates"

### **Package Opportunities**

- **Monthly Wellness**: 4 x 60min sessions for $420 ($105 each)
- **Deep Relaxation Package**: 3 x 90min for $495 ($165 each)
- **Athletic Recovery**: 3 x 120min sports massage for $720 ($240 each)

---

## ✅ **Implementation Checklist**

### **Immediate Updates Needed**

- [x] Update website services pricing
- [ ] Update Cal.com event types and pricing
- [ ] Update marketing materials with new rates
- [ ] Update Stripe payment amounts
- [ ] Test booking flow with new pricing

### **Marketing Material Updates**

- [x] Update MARKETING_CONTENT.md with new pricing
- [x] Update social media templates
- [ ] Update RTF promotional files (see RTF_UPDATE_INSTRUCTIONS.md)
- [ ] Create new pricing graphics/images

---

## 🔧 **Technical Implementation**

### **Website Updates Required**

- Services page pricing ✅ (completed)
- Booking form validation for new durations
- Payment processing for new amounts
- Receipt/confirmation emails with correct pricing

### **Cal.com Configuration**

1. **Per-Service Setup**: Create individual event types
2. **Duration Options**: Configure multiple durations per service
3. **Stripe Integration**: Update payment amounts
4. **Booking Limits**: Set appropriate session limits

---

**Next Steps**: Update Cal.com events and test the complete booking flow with the new pricing structure.
