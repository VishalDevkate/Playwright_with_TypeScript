// premitive data types in TypeScript:
// 1.String data type
let empName: string = "Harish";
// empName = 2; // not allowed  to store number into string type variable
let empDept: string = "IT";
console.log("empName: ", empName, "empDept: ", empDept);

// 2.Number data type
let salary:number = 40000.00;
salary = 20000;  //Allowed
// salary = "Hi"   // Not allowed to store string into number type variable
let empID = 40.88;
console.log("empID: ", empID, "salary: ", salary);

// 3.Boolean data type
let isBillable: boolean = true;
//isBillable = "no" // Not allowed
console.log("isBillable: ", isBillable);

// Non-primitive data types in TypeScript:
// 1.any
let data: any = "hi";
console.log("data.toUppercase(): ", data.toUpperCase());
data = 100;
console.log("data.toUppercase(): ", data.toUpperCase());  // This will throw a runtime error because 'data' is now a number and does not have the method 'toUpperCase'
//Above problem is resolved using unknown type. The unknown type is similar to the any type, but it is safer because it requires type checking before performing operations on the variable.

// 2.unknown
let data1: unknown = "hi";
console.log("data1.toUppercase(): ", (data1 as string).toUpperCase());
data1 = 100;
//console.log("data1.toUppercase(): ", data1.toUpperCase());  // This will throw a runtime error because 'data1' is now a number and does not have the method 'toUpperCase'
//console.log("data1.toUppercase(): ", (data1 as number).toUpperCase());  // This will throw a compile-time error because 'data1' is of type 'unknown' and does not have the method 'toUpperCase'

