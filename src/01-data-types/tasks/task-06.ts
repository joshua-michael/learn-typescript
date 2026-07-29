/**
 * An online marketplace sells thousands of products every day. 
 * To display complete product information, the system stores a product code, product name, selling price, 
 * stock quantity, product weight, average customer rating, and whether the product is currently discounted.
 * 
 * Task:
 * 1. Define a proper type for the product information.
 * 2. Implement a type that you defined on 3 products data.
 * 
 * display the product data using console.log.
 */


type Product = {
  productCode: string;
  productName: string;
  sellingPrice: number;
  stockQuantity: number;
  productWeight: number;
  averageCustomerRating: number;
  discounted: boolean;
};

const product1: Product = {
  productCode: "P001",
  productName: "Wireless Mouse",
  sellingPrice: 250000,
  stockQuantity: 50,
  productWeight: 0.2,
  averageCustomerRating: 4.7,
  discounted: true,
};

const product2: Product = {
  productCode: "P002",
  productName: "Mechanical Keyboard",
  sellingPrice: 750000,
  stockQuantity: 30,
  productWeight: 0.9,
  averageCustomerRating: 4.8,
  discounted: false,
};

const product3: Product = {
  productCode: "P003",
  productName: "USB Flash Drive 64GB",
  sellingPrice: 120000,
  stockQuantity: 100,
  productWeight: 0.05,
  averageCustomerRating: 4.6,
  discounted: true,
};

console.log(product1);
console.log(product2);
console.log(product3);