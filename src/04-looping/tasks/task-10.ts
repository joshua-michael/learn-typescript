/**3'
 * An LMS stores assignment submission information on array below.
 * Business Rules
 * - Students who do not submit automatically receive a score of 0.
 * - A passing score is 75.
 * - Submitted assignments with a score below 75 require revision.
 * 
 * Student Tasks using a loop for:
 * - Count students who submitted their assignment.
 * - Count students who did not submit.
 * - Count students who passed.
 * - Count students who must revise their assignment.
 * - Display the names of students who did not submit.
 * - Display the names of students who must revise.
 * - Calculate the class average score.
 */

type submission = {student: string 
    submitted:boolean 
    score:number}

const submissions = [
    { student: "Alya", submitted: true, score: 92 },
    { student: "Budi", submitted: false, score: 0 },
    { student: "Citra", submitted: true, score: 78 },
    { student: "Dimas", submitted: true, score: 65 },
    { student: "Eka", submitted: false, score: 0 },
    { student: "Fajar", submitted: true, score: 84 },
    { student: "Gita", submitted: true, score: 90 },
    { student: "Hana", submitted: true, score: 73 }
];

let submitted : number = 0;
let notSubmit : number = 0;
let passed : number = 0;
let revise : number = 0;
let average : number = 0;
let studentnotsubmit : string[] = [];
let studentmustrevise : string[] = [];
let totalScore : number = 0;

for(let i=0 ; i < submissions.length ; i++){
    let submit = submissions[i];
    totalScore += submit.score;
    if(submit.submitted){
        submitted++;
        if(submit.score >= 75){
           passed++;
        }else{
            revise++;
            studentmustrevise.push(submit.student);
        }
    }
    else{
        notSubmit++;
        studentnotsubmit.push(submit.student);
    }
}
average = totalScore/submissions.length;
console.log("Student submitted their assignment = " + submitted);
console.log("Student did not submit = " + notSubmit);
console.log("Student passed 75+ = " + passed);
console.log("Student need revise = " + revise);
console.log("students who did not submit = " + studentnotsubmit);
console.log("Student who must revise = " + studentmustrevise);
console.log("Average Score = " + average);