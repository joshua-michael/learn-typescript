/**1
 * A warehouse stores the stock quantity of each product in following array.
 * Warehouse Rules:
 * - Out of Stock → quantity = 0
 * - Low Stock → quantity < 10
 * - Safe Stock → quantity ≥ 10
 * 
 * Students have to Calculate:
 * - Number of Out of Stock products
 * - Number of Low Stock products
 * - Number of Safe Stock products
 * - Total inventory
 * - Average stock quantity
 */

const stocks = [
    25, 0, 18, 6, 42,
    9, 0, 55, 13, 2,
    30, 8, 41, 0, 16
];

let OutofStock : number = 0 ;
let LowStock : number = 0 ;
let SafeStock : number = 0 ;
let TotalInventory : number = 0 ;
let AverageStock : number = 0 ;

for(let i=0 ; i < stocks.length ; i++){
    const stock = stocks[i];
    TotalInventory += stock;
    if(stock === 0){
        OutofStock++;
    }else if( stock < 10){
        LowStock++;
    }else{
        SafeStock++;
    }
}
AverageStock = TotalInventory/stocks.length;

console.log("Out of stock = " + OutofStock);
console.log("Low Stock = "+ LowStock);
console.log("Safe Stock = "+ SafeStock);
console.log("Total Inventory" + TotalInventory);