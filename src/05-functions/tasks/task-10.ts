/**
 * An online learning platform stores course completion information.
 * The academy director wants a dashboard containing:
 * Completion Statistics:
 * - Total enrollments
 * - Completed enrollments
 * - Incomplete enrollments
 * - Completion percentage
 * 
 * Academic Statistics:
 * - Highest score
 * - Lowest score
 * - Average score
 * - Students with passing scores (≥ 75)
 * 
 * Course Statistics:
 * - Number of students enrolled in each course
 * - Average score for each course
 * 
 * Learning Statistics:
 * - Total learning hours
 * - Average learning duration
 * 
 * Student Tasks:
 * You must design your own program architecture.
 * Requirements
 * Your solution must contain:
 * - At least 10 non-void functions
 * - At least 2 void functions
 * - No duplicated calculations
 * - Each function must have one responsibility
 * - Every printed value must come from another function
 * - Use meaningful function names and parameters
 * Reuse existing functions whenever possible
 */

import { emit } from "node:cluster";

const enrollments = [
    {student: "Alya",course: "TypeScript",completed: true,score: 91,duration: 38},
    {student: "Budi",course: "TypeScript",completed: false,score: 45,duration: 12},
    {student: "Citra",course: "Database",completed: true,score: 87,duration: 42},
    {student: "Dimas",course: "Backend",completed: true,score: 96,duration: 40},
    {student: "Eka",course: "Database",completed: false,score: 60,duration: 18},
    {student: "Fajar",course: "Backend",completed: true,score: 82,duration: 35},
    {student: "Gita",course: "TypeScript",completed: true,score: 88,duration: 36},
    {student: "Hana",course: "Backend",completed: false,score: 70,duration: 20}];

type Enrollment = {
  student: string,
  course: string,
  completed: boolean,
  score: number,
  duration: number
}

function Total_enrollments(data: Enrollment[]): number {
  return data.length;
}

function CompletednIncompleted(data: Enrollment[]): {completed: number, incomplete: number} {
  let completed = 0;
  let incomplete = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i].completed) {
      completed++;
    } else {
      incomplete++;
    }
  }
  return {completed, incomplete};
}

function Completion_percentage(data: Enrollment[]): number {
  const stats = CompletednIncompleted(data);
  return (stats.completed / data.length) * 100;
}

//Academic Statistics
function HighestnLowest(data: Enrollment[]): {Lowest: number, Highest: number} {
    let Highest = data[0].score;
    let Lowest = data[0].score;

    for (let i = 1; i < data.length; i++) {
        if (data[i].score > Highest) {
            Highest = data[i].score;
        }
        if (data[i].score < Lowest) {
            Lowest = data[i].score;
        }
    }

    return {Lowest, Highest};
}

function Average_score(data:Enrollment[]):number{
    let Average = 0;
    for(let i=0;i<data.length;i++){
        Average +=data[i].score
    }
    return Average/data.length;
}

function Passes_score75(data:Enrollment[]):number{
    let passscore = 0;
    for(let i=0;i<enrollments.length ; i++){
        if(data[i].score >= 75){
            passscore++;
        }
    }
    return passscore;
}

//Course Statistics
function NumberofStudentsEnrolledinEachCourse(StudentArray: {course: string}[], course: string):number{
    let total : number =0;
    for(let i=0 ; i<StudentArray.length ; i++){
        if(StudentArray[i].course == course){
            total++;
        }
    }
    return total;

}

function AverageScoreforEachCourse(data:Enrollment[]):number{
    let total = 0;
    for (let i = 0; i < data.length; i++) {
        total += data[i].score;
    }
    return total / data.length;
}

//Learning Statistics
function TotalLearningHours(data:Enrollment[]):number{
    let total = 0;
    for (let i=0 ; i<data.length;i++){
        total += data[i].duration
    }
    return total;
}
function AverageLearningDuration(data:Enrollment[]):number{
    let total=0;
    for (let i=0;i<data.length;i++){
        total += data[i].duration
    }
    return total/data.length;
}
function ShowStatistics():void{
    const stats = CompletednIncompleted(enrollments);
    const HnL = HighestnLowest(enrollments);
    console.log("Total enrollments = "+ Total_enrollments(enrollments));
    console.log("Completed enrollments = "+ stats.completed);
    console.log("Incompleted enrollments = "+ stats.incomplete);
    console.log("Completion percentage = "+ Completion_percentage(enrollments));
    console.log("Highest score = "+ HnL.Highest);
    console.log("Lowest score = "+ HnL.Lowest);
    console.log("Average score = "+ Average_score(enrollments));
    console.log("score <= 75 = "+ Passes_score75(enrollments));
    console.log("TypeScript Students = "+ NumberofStudentsEnrolledinEachCourse(enrollments,"TypeScript"));
    console.log("Database Students = "+ NumberofStudentsEnrolledinEachCourse(enrollments,"Database"));
    console.log("Backend Students = "+ NumberofStudentsEnrolledinEachCourse(enrollments,"Backend"));
    console.log(" Average Score for Each Course = "+ AverageScoreforEachCourse(enrollments));
    console.log("Total Learning Hours = " + TotalLearningHours(enrollments));
    console.log("Average Learning Duration = " + AverageLearningDuration(enrollments));

}