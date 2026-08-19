/** 1
 * An online store wants to generate a daily sales dashboard. All transaction amounts are stored in an array.
 * Instead of writing one long program, the development team decides to split the calculations into reusable functions.
 * The dashboard should display:
 * - Total sales
 * - Highest transaction
 * - Lowest transaction
 * - Average transaction
 * - Number of transactions above Rp500,000
 * 
 * Student Tasks
 * Create the following functions:
 */
const sales = [82000, 75000, 91000, 64000, 880000, 73000, 95000, 800000];
function calculateTotalSales(sales: number[]): number {
    let total = 0;
    for (let i = 0; i < sales.length; i++) {
        total += sales[i];
    }
    return total;
}

function findHighestTransaction(sales: number[]): number {
    let Highest=sales[0];
    for(let i=0;i<sales.length;i++){
        if(sales[i]>Highest){
            sales.push(Highest);
        }
    }
    return Highest;
}

function findLowestTransaction(sales: number[]): number {
    let Lowest=sales[0];
    for(let i=0;i<sales.length;i++){
        if(sales[i]<Lowest){
            sales.push(Lowest);
        }
    }
    return Lowest;
}

function calculateAverageSale(sales: number[]): number {
    let Total = 0;
    for(let i=0;i<sales.length ; i++){
        Total+=sales[i];
    }
    return Total/sales.length;
}

function countLargeTransactions(sales: number[], minimumAmount: number): number {
    let LargeTransactions = sales[0];
    for(let i=0;i<sales.length ; i++){
        if(LargeTransactions > 500000){
            LargeTransactions++;
        }
    }
    return LargeTransactions;
}