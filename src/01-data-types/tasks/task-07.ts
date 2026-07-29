/**
 * An online learning platform allows students to register for programming courses. 
 * Every registration stores information about both the student and the selected course. 
 * Student information includes student ID, full name, and grade level. 
 * Course information includes the course ID, course title, instructor name, 
 * and total learning hours. Finally, the registration also records the registration date and whether the payment has been completed.
 * 
 * Task:
 * 1. Define a proper type for the registration information.
 * 2. Implement a type that you defined on 3 registration data.
 * 
 * display the registration data using console.log.
 */
 
type Registration = {
  studentID: string;
  fullName: string;
  gradeLevel: number;
  courseID: string;
  courseTitle: string;
  instructorName: string;
  totalLearningHours: number;
  registrationDate: string;
  paymentCompleted: boolean;
};

const registration1: Registration = {
  studentID: "S001",
  fullName: "Alice Johnson",
  gradeLevel: 11,
  courseID: "C101",
  courseTitle: "TypeScript Basics",
  instructorName: "Mr. David",
  totalLearningHours: 40,
  registrationDate: "2026-07-27",
  paymentCompleted: true,
};

const registration2: Registration = {
  studentID: "S002",
  fullName: "Fadhil",
  gradeLevel: 12,
  courseID: "C102",
  courseTitle: "JavaScript Advanced",
  instructorName: "Mrs. Sarah",
  totalLearningHours: 50,
  registrationDate: "2026-07-27",
  paymentCompleted: true,
};

const registration3: Registration = {
  studentID: "S003",
  fullName: "Joshua",
  gradeLevel: 10,
  courseID: "C103",
  courseTitle: "Python Programming",
  instructorName: "Mr. Michael",
  totalLearningHours: 45,
  registrationDate: "2026-07-27",
  paymentCompleted: false,
};

console.log(registration1);
console.log(registration2);
console.log(registration3);
