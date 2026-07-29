/**
 * An internet café charges customers Rp8,000 per hour. 
 * Customers are billed for every started hour. If the total playing time exceeds 5 hours, they receive a 15% discount.
 * Today, a customer used a computer for:
 * 7 hours and 35 minutes
 * 
 * 
 * You need to determine:
 * - Total playing time in minutes
 * - Remaining minutes after full hours
 * - Total billed hours
 * - Total payment before discount
 * - Discount amount
 * - Final payment
 */
const ratePerHour: number = 8000;

const hoursUsed: number = 7;
const minutesUsed: number = 35;

const totalMinutes: number = (hoursUsed * 60) + minutesUsed;

const remainingMinutes: number = totalMinutes % 60;

const billedHours: number = Math.ceil(totalMinutes / 60);

const paymentBeforeDiscount: number = billedHours * ratePerHour;

const discount: number = billedHours > 5 ? paymentBeforeDiscount * 0.15 : 0;

const finalPayment: number = paymentBeforeDiscount - discount;

console.log("Total Playing Time (minutes):", totalMinutes);
console.log("Remaining Minutes:", remainingMinutes);
console.log("Billed Hours:", billedHours);
console.log("Payment Before Discount: Rp" + paymentBeforeDiscount);
console.log("Discount Amount: Rp" + discount);
console.log("Final Payment: Rp" + finalPayment);
