/**
 * A university stores enrollment information at following array
 * The university needs a report containing:
 * - Total students
 * - Active students
 * - Inactive students
 * - Software Engineering students
 * - Networking students
 * - Multimedia students
 * 
 * Complete following functions!
 */

const students = [
  { name: "Alya", major: "Software Engineering", active: true },
  { name: "Budi", major: "Networking", active: false },
  { name: "Citra", major: "Software Engineering", active: true },
  { name: "Dimas", major: "Multimedia", active: true },
  { name: "Eka", major: "Networking", active: false }
];

function countActiveStudents(StudentArray: {active: boolean}[]): number {
  let totalActive: number = 0;
  for (let i = 0; i < StudentArray.length; i++) {
    if (StudentArray[i].active) {
      totalActive++;
    }
  }
  return totalActive;
}

function countInactiveStudents(StudentArray: {active: boolean}[]): number {
  let totalInactive: number = 0;
  for (let i = 0; i < StudentArray.length; i++) {
    if (!StudentArray[i].active) {
      totalInactive++;
    }
  }
  return totalInactive;
}

function countStudentsByMajor(StudentArray: {major: string}[], major: string): number {
  let total: number = 0;
  for (let i = 0; i < StudentArray.length; i++) {
    if (StudentArray[i].major === major) {
      total++;
    }
  }
  return total;
}

function printEnrollmentReport(StudentArray: {major: string, active: boolean}[]): void {
  console.log("Total students =", StudentArray.length);
  console.log("Active students =", countActiveStudents(StudentArray));
  console.log("Inactive students =", countInactiveStudents(StudentArray));
  console.log("Software Engineering students =", countStudentsByMajor(StudentArray, "Software Engineering"));
  console.log("Networking students =", countStudentsByMajor(StudentArray, "Networking"));
  console.log("Multimedia students =", countStudentsByMajor(StudentArray, "Multimedia"));
}

printEnrollmentReport(students);