//import { count } from "node:console";

/**
 * An LMS stores assignment submission data at following array.
 * Business Rules
 * - Passing score = 75
 * - Students who do not submit receive 0
 * - Submitted assignments below 75 require revision.
 * 
 * The principal requests a report showing:
 * - Total students
 * - Submitted assignments
 * - Missing assignments
 * - Passed students
 * - Students requiring revision
 * - Average score
 * - Highest score
 * - Lowest score
 * 
 * Student Tasks
 * 1. Design your own functions.
 * At minimum, your solution must contain:
 * - 7 non-void functions
 * - 1 void function to display the report.
 * 
 */
const submissions = [
    {student: "Alya",submitted: true,score: 90},
    {student: "Budi",submitted: false,score: 0},
    {student: "Citra",submitted: true,score: 84},
    {student: "Dimas",submitted: true,score: 72},
    {student: "Eka",submitted: false,score: 0},
    {student: "Fajar",submitted: true,score: 96}];

type submission = {student: string 
    submitted:boolean 
    score:number}

function getTotalStudents(data: submission[]): number { 
    let TotalStudent = 0;
    for(let i=0;i<data.length ; i++){
        if(data[i].student)TotalStudent++;
    }
    return TotalStudent;
}

function getSubmitted(data:submission[]): number { 
    let count = 0;
    for(let i=0; i<data.length; i++){
        if(data[i].submitted) count++;
    }
    return count;
}
function getMissing(data: submission[]): number {
    let MissingAssignments = 0;
    for(let i=0; i<data.length ; i++){
        if(!data[i].submitted)MissingAssignments++;
    }
    return MissingAssignments;
}
function getPassed(data: submission[]): number {
    let Passed = 0;
    for(let i=0 ; i<data.length;i++){
        if (data[i].submitted && data[i].score >= 75) {
        Passed++;
        }
    }
    return Passed;
}
function getRevision(data: submission[]): string[] {
    let NeedRevision:string[]=[];
    for(let i=0 ; i<data.length ; i++){
        if (data[i].submitted && data[i].score < 75) {
        NeedRevision.push(data[i].student);
    }
}
    return NeedRevision;
}

function getAverage(data: submission[]): number{
    let total = 0;
    for (let i = 0; i < data.length; i++) {
        total += data[i].score;
    }
    return total / data.length;
}
function getHighest(data: submission[]): number { 
    let highest = data[0].score;
    for (let i = 1; i < data.length; i++) {
        if (data[i].score > highest) {
            highest = data[i].score;
        }
    }
    return highest;
}
function getLowest(data: submission[]): number {
    let Lowest=data[0].score;
    for(let i=0;i<data.length;i++){
        if(data[i].score<Lowest){
            Lowest = data[i].score;
        }
    }
    return Lowest;
}

function displayReport(data: submission[]): void {
    console.log("Total Students = " + getTotalStudents(data));
    console.log("Submitted Assignments = " + getSubmitted(data));
    console.log("Missing assignments = " + getMissing(data));
    console.log("Passed student = " + getPassed(data));
    console.log("Student need revision = " + getRevision(data));
    console.log("Average Score = " + getAverage(data));
    console.log("Highest Score = " + getHighest(data));
    console.log("Lowest Score = " + getLowest(data));
}
