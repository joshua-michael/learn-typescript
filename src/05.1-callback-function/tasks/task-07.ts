/**
 * An LMS stores student performance data below.
 * The school wants to analyze students using different criteria.
 * A student is considered academically successful if:
 * - Score ≥ 75
 * - Attendance ≥ 90%
 * 
 * 
 * The teacher wants to generate:
 *  - Pass/fail status.
 *  - Academic performance category.
 *  - Attendance status.
 *  - Final recommendation.
 * 
 * Recommendation Rules:
 * ----------------------------------------------------------------|
 * | Condition                      | Recommendation               |
 * | ------------------------------ | ---------------------------- |
 * | Score ≥ 90 AND attendance ≥ 90 | Excellent                    |
 * | Score ≥ 75 AND attendance ≥ 90 | Good                         |
 * | Score ≥ 75 BUT attendance < 90 | Improve Attendance           |
 * | Score < 75                     | Improve Academic Performance |
 * ----------------------------------------------------------------|
 * 
 * Challenge:
 * - processStudents() should know nothing about these rules.
 * - It should only process the students and execute the callback.
 */
type Studentss = {
    name: string
    score: number
    attendance: number
}

const students:Studentss[] = [
    { name: "Alya", score: 92, attendance: 96 },
    { name: "Budi", score: 68, attendance: 88 },
    { name: "Citra", score: 84, attendance: 91 },
    { name: "Dimas", score: 73, attendance: 95 },
    { name: "Eka", score: 95, attendance: 82 },
    { name: "Fajar", score: 79, attendance: 97 }
];

type PERFORMANCE_STATUS = "Excellent" | "Good" | "Improve Attendance" | "Improve Academic Performance"
type SCORE_STATUS = "PASS" | "FAIL"
type ScoreStatus = Studentss & {status: SCORE_STATUS}
type PerformanceStatus = Studentss & {performanceStat: PERFORMANCE_STATUS}

function PassFailStatus(selectedStudent: Studentss): ScoreStatus {
    const score = selectedStudent.score
    let passStatus: SCORE_STATUS = "PASS"
    if (score >= 75) {
        passStatus = "PASS"
    }else{
        passStatus = "FAIL"
    }
    return{
        ...selectedStudent, status: passStatus
    }
}

function P(selectedStudent: Studentss): PerformanceStatus {
    const order = selectedStudent.score
    let categoryStatus: PERFORMANCE_STATUS = "Excellent"
    if (order >= 1500000) {
        categoryStatus = "Excellent"
    } else if(order>=500000 && order < 1500000) {
        categoryStatus = "Good"
    } else if(order>=500000 && order < 1500000){
        categoryStatus = "Improve Academic Performance"
    }else if(order>=500000 && order < 1500000){
        categoryStatus = "Improve Attendance"
    }
    return{
        ...selectedStudent, performanceStat: categoryStatus
    }
}


function studentProcess<T>(
    arr: Studentss[],
    callback: (student: Studentss) => T
): T[] {
    const results: T[]=[]
    for(let i=0;i<arr.length;i++){
        const result = callback(arr[i])
        results.push(result)
    }
    return results;
}