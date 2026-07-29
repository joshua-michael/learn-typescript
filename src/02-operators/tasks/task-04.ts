/**
 * An online store is processing a customer's shopping cart.
 * The customer purchased:
 * 
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Mouse Pad           | 120000 |        1 |
 * 
 * Business Rules:
 * - Customers receive 10% discount if the total purchase exceeds Rp1,000,000.
 * - Only Premium members receive free shipping.
 * - Every purchased product increases the total item counter.
 * 
 * Additional Information: Current customer is Premium member.
 * 
 * Task:
 *  - Calculate subtotal.
 *  - Count the total purchased items using an increment operator.
 *  - Determine whether a discount should be applied.
 *  - Calculate the final payment.

 */
const mechanicalKeyboardPrice: number = 850000;
const wirelessMousePrice: number = 275000;
const mousePadPrice: number = 120000;

const mechanicalKeyboardQuantity: number = 1;
const wirelessMouseQuantity: number = 2;
const mousePadQuantity: number = 1;

const TotalKeyboard = mechanicalKeyboardPrice * mechanicalKeyboardQuantity;
const TotalMouse = wirelessMousePrice * wirelessMouseQuantity;
const TotalMousePad = mousePadPrice * mousePadQuantity;

const subtotal = TotalKeyboard + TotalMouse + TotalMousePad;

let totalItems = 0;
totalItems += mechanicalKeyboardQuantity;
totalItems += wirelessMouseQuantity;
totalItems += mousePadQuantity;

const discountRate: number = subtotal > 1000000 ? 0.1 : 0;
const discountAmount: number = subtotal * discountRate;

const isPremium: boolean = true;
const shippingFee: number = isPremium ? 0 : 50000;

const finalPayment: number = subtotal - discountAmount + shippingFee;

console.log("Subtotal:", subtotal);
console.log("Total Items:", totalItems);
console.log("Discount:", discountAmount);
console.log("Shipping Fee:", shippingFee);
console.log("Final Payment:", finalPayment);