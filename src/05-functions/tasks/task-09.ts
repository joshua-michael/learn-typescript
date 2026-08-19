/**
 * A hospital stores patient information in the following array.
 * The hospital director requests a daily report containing:
 * - Total patients
 * - Total admitted patients
 * - Total discharged patients
 * - Number of patients in each department
 * - Highest hospital bill
 * - Lowest hospital bill
 * - Average hospital bill
 * - Total hospital revenue
 * - Names of admitted patients
 * 
 * Student Tasks
 * Design a program using multiple reusable functions.
 * 
 * Requirements
 * - Create at least 8 non-void functions.
 * - Create 1 void function to print the report.
 * - Each function should perform only one responsibility.
 * - printHospitalReport() must only display results.
 * - No duplicated calculations.
 */
const patients = [
    {id: "PT001",name: "Alya",age: 17,department: "Pediatrics",admitted: true,bill: 850000},
    {id: "PT002",name: "Budi",age: 45,department: "Cardiology",admitted: false,bill: 1200000},
    {id: "PT003",name: "Citra",age: 68,department: "Cardiology",admitted: true,bill: 2500000},
    {id: "PT004",name: "Dimas",age: 33,department: "Orthopedics",admitted: true,bill: 640000},
    {id: "PT005",name: "Eka",age: 14,department: "Pediatrics",admitted: false,bill: 350000}];
type patient={id:string,name:string,age:number,department:string,admitted:boolean,bill:number};

function TotalPatient(data:patient[]):number{
    let Totalid = 0;
    for(let i=0;i<data.length;i++){
        if(data[i].age){
            Totalid++;
        }
    }
    return Totalid;
}

function admittedPatient(data:patient[]):number{
    let admitted = 0;
    let NamesAdmittedPatients:string[]= [];
    for(let i=0;i<data.length;i++){
        if(data[i].admitted){
            NamesAdmittedPatients.push(data[i].name);
            admitted++;
        }
    }
    return admitted;
}
function dischargedpatients(data:patient[]):number{
    let discharged = 0;
    for(let i=0;i<data.length;i++){
        if(data[i].bill)discharged++;
    }
    return discharged;
}
function NumberofPatientsEachdepartment(PatientArray:{data:string}[],data:string):number{
    let total : number =0;
    for(let i=0 ; i<data.length ; i++){
        if(PatientArray[i].data=== data){
            total++;
        }
    }
    return total;
}
function HighestBill(data:patient[]):number{
    let highest = data[0].bill;
    for (let i = 1; i < data.length; i++) {
        if (data[i].bill > highest) {
            highest = data[i].bill;
        }
    }
    return highest;
}
function LowestBill(data:patient[]):number{
    let Lowest = data[0].bill;
    for (let i = 1; i < data.length; i++) {
        if (data[i].bill < Lowest) {
            Lowest = data[i].bill;
        }
    }
    return Lowest;
}

function AverageBill(data:patient[]):number{
    let Average = 0;
    for(let i=0;i<data.length;i++){
        Average +=data[0].bill
    }
    return Average/data.length;
}
function TotalHospitalRevenue(data:patient[]):number{
    let revenue = 0;
    for(let i=0;i<data.length;i++){
        revenue += data.length;
    }
    return revenue;
}

function printHospitalReport(PatientArray:{data:string}[],data:patient[]):void{
    console.log("Total Patient = "+ TotalPatient(data));
    console.log("Admitted Patient = "+ admittedPatient(data));
    console.log("Discharged Patient = "+ dischargedpatients(data));
    console.log("Software Engineering students =", NumberofPatientsEachdepartment(PatientArray, "Pediatrics"));
    console.log("Networking students =", NumberofPatientsEachdepartment(PatientArray, "Cardiology"));
    console.log("Multimedia students =", NumberofPatientsEachdepartment(PatientArray, "Orthopedics"));
    console.log("Highest Bill = "+ HighestBill(data));
    console.log("Lowest Bill = " + LowestBill(data));
    console.log("Total Hosppital Revenue = " + TotalHospitalRevenue(data));
}