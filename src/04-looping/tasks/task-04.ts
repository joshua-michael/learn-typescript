/**
 * An online store wants to analyze today's sales transactions. 
 * Each transaction amount is stored in an array.
 * ---------------------------------
 * const sales = [
 * 125000,
 * 350000,
 * 78000,
 * 910000,
 * 150000,
 * 420000,
 * 275000,
 * 99000,
 * 640000,
 * 18000
 * ]
 * -------------------------------------
 * 
 * Student task in calculate:
 * 1. Total sales revenue
 * 2. Highest transaction
 * 3. Lowest transaction
 * 4. Number of transactions worth Rp300,000 or more
 * 5. Average transaction value
 */

const sales = [125000, 350000, 78000, 910000, 150000, 420000, 275000, 99000, 640000, 18000 ];

let TotalSalesRevenue : number = 0;
let HighestTransaction : number = sales[0];
let LowestTransaction : number = sales[0];
let up300worth : number = 0;
let AverageTransaction : number = 0;

for(let i=0; i < sales.length; i++){
  const sale = sales[i];
  TotalSalesRevenue += sale;
  if(HighestTransaction <= sale){
    HighestTransaction = sale;
  }
  if(LowestTransaction >= sale){
    LowestTransaction = sale;
  }
  if(up300worth <= 300000){
    up300worth++;
  }
}

AverageTransaction = TotalSalesRevenue / sales.length;

console.log("Total Sales Revenue = " + TotalSalesRevenue);
console.log("Highest Transaction = " + HighestTransaction);
console.log("Lowest Transaction = " + LowestTransaction);
console.log("Transaction worth +300k = " + up300worth);
console.log("Average Transaction value = " + AverageTransaction);