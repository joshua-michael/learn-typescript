/**
 * SMK Telkom Malang calculates each student's final score using several assessment components. 
 * Before calculating the final grade, the system stores every assessment score as a separate variable. 
 * The homeroom teacher entered the following information for one student. 
 * The student named Nadia Putri has a student ID of ST2026045. She earned 88.5 on assignments, 
 * 84 on the midterm exam, and 91.5 on the final exam. Because she submitted every assignment before the deadline, 
 * she received an attendance score of 100. The school also records that Nadia participates in extracurricular activities, 
 * so this information should also be stored.
 * 
 * Task:
 * 
 * 1. dentify all values that should be stored as variables.
 * 2. Determine the most appropriate data type for each variable.
 * 3. Create the variable declarations using TypeScript.
 * 4. Display the student data using console.log.
 */

let Nama: string = "Nadia Putri";
let studentID: string = "ST2026045";
let assignments: number = 88.5;
let midtermExam: number = 84;
let finalExam: number = 91.5;
let attendance: number = 100;
let extracurricularActivities: boolean = true;

console.log("Nama siswa:", Nama);
console.log("ID Siswa:", studentID);
console.log("Nilai Tugas:", assignments);
console.log("Nilai Ujian Tengah Semester:", midtermExam);
console.log("Nilai Ujian Akhir Semester:", finalExam);
console.log("Nilai Kehadiran:", attendance);
console.log("Kegiatan Ekstrakurikuler:", extracurricularActivities);