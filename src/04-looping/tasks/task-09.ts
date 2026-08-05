/**
 * A university stores the final grades of students enrolled in the Backend Development course at array below.
 * Grade Categories
 * - A : 90–100
 * - B : 80–89
 * - C : 70–79
 * - D : below 70
 * 
 * Student Task Calculate:
 * - Number of A students
 * - Number of B students
 * - Number of C students
 * - Number of D students
 * - Highest score
 * - Lowest score
 * - Average score
 */

const students = [
    { name: "Alya", score: 88 },
    { name: "Budi", score: 71 },
    { name: "Citra", score: 95 },
    { name: "Dimas", score: 63 },
    { name: "Eka", score: 84 },
    { name: "Fajar", score: 79 },
    { name: "Gita", score: 92 },
    { name: "Hana", score: 67 }
];

let Astud : number = 0;
let Bstud : number = 0;
let Cstud : number = 0;
let Dstud : number = 0;
let Highest : number = 0;
let Lowest : number = 0;
let Average : number = 0;
let totalScore: number = 0;

for(let i=0 ; i<students.length ; i++ ){
    const student = students[i];
    if(student.score >= 90 && student.score <= 100){
        Astud++;
    }else if(student.score >= 80 && student.score <= 89){
        Bstud++;
    }else if(student.score >= 70 && student.score <= 79){
        Cstud++;
    }else{
        Dstud++;
    }
    if (student.score > Highest) {
        Highest = student.score;
    }
    if (Lowest === 0 || student.score < Lowest) {
        Lowest = student.score;
    }
    totalScore += student.score;
}
Average = totalScore / students.length;