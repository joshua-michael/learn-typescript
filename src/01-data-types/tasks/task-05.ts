/**
 * A software company records daily employee attendance. 
 * Every attendance record stores the employee's ID, employee name, date, check-in time, check-out time, 
 * total working hours, and whether the employee was present on that day.
 * 
 * Task:
 * 1. Define a proper type for the attendance information.
 * 2. Implement a type that you defined on 3 attendance data.
 * 
 * display the attendance data using console.log.
 */

type Attendance = {
  employeeID: string;
  employeeName: string;
  date: string;
  checkInTime: string;
  checkOutTime: string;
  totalHours: number;
  present: boolean;
};

const attendance1: Attendance = {
  employeeID: "E001",
  employeeName: "Alice",
  date: "2026-07-27",
  checkInTime: "09:00",
  checkOutTime: "17:00",
  totalHours: 8,
  present: true,
};

const attendance2: Attendance = {
  employeeID: "E002",
  employeeName: "Fadhil",
  date: "2026-07-27",
  checkInTime: "09:00",
  checkOutTime: "17:00",
  totalHours: 8,
  present: true,
};

const attendance3: Attendance = {
  employeeID: "E003",
  employeeName: "Joshua",
  date: "2026-07-27",
  checkInTime: "09:00",
  checkOutTime: "15:00",
  totalHours: 6,
  present: true,
};

console.log(attendance1);
console.log(attendance2);
console.log(attendance3);