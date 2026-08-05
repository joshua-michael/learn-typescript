/**
 * A hotel determines room availability using the following rules.
 * First, the system checks whether rooms are still available.
 * If rooms are available:
 * - Premium members receive a free room upgrade.
 * - Regular customers receive the reserved room only.
 * 
 * If no rooms are available:
 * - Premium members are placed on the priority waiting list.
 * - Regular customers are informed that no rooms are available.
 * 
 * Today's reservation:
 * | Information    | Value       |
 * | -------------- | ----------- |
 * | Customer Name  | Nadia Putri |
 * | Premium Member | Yes         |
 * | Room Available | No          |
 * 
 * The system should display the appropriate message.
 * Student Tasks: 
 * 1. Declare all variables.
 * 2. Implement the logic using nested if statements.
 * 3. Display the reservation result.
 */
const CustomerName: string = "Nadia Putri";
const PremiumMember: boolean = true;
const RoomAvailable: boolean = false;

let reservationMessage: string = "";

if (RoomAvailable) {
  if (PremiumMember) {
    reservationMessage = `${CustomerName} receives a free room upgrade.`;
  } else {
    reservationMessage = `${CustomerName} receives the reserved room.`;
  }
} else {
  if (PremiumMember) {
    reservationMessage = `${CustomerName} is placed on the priority waiting list.`;
  } else {
    reservationMessage = `${CustomerName} is informed that no rooms are available.`;
  }
}

console.log(reservationMessage);

