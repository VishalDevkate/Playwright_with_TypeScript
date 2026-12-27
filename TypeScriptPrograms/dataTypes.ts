// premitive data types in TypeScript:
// 1.String data type
let empName: string = "Harish";
// empName = 2; // not allowed  to store number into string type variable
let empDept: string = "IT";
console.log("empName: ", empName, "empDept: ", empDept);
console.log("type of empName: ",typeof empName);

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
//console.log("data.toUppercase(): ", data.toUpperCase());  // This will throw a runtime error because 'data' is now a number and does not have the method 'toUpperCase'
//Above problem is resolved using unknown type. The unknown type is similar to the any type, but it is safer because it requires type checking before performing operations on the variable.

// 2.unknown
let data1: unknown = "hi";
console.log("data1.toUppercase(): ", (data1 as string).toUpperCase());
data1 = 100;
//console.log("data1.toUppercase(): ", data1.toUpperCase());  // This will throw a runtime error because 'data1' is now a number and does not have the method 'toUpperCase'
//console.log("data1.toUppercase(): ", (data1 as number).toUpperCase());  // This will throw a compile-time error because 'data1' is of type 'unknown' and does not have the method 'toUpperCase'

// 3.Object
let empObj = { name: "Harish", dept: "IT" };
console.log("empObj: ", empObj);
console.log("empObj.name: ", empObj.name);  
empObj.dept = "HR";  // Allowed to change the value of existing property
//empObj.salary = 40000;  //Error. Not allowed to add new property to the object because the object is of a specific type
console.log("typeof empObj.name: ",typeof empObj.name);
console.log("typeof empObj: ",typeof empObj);


// 4.enum
enum Color {
    Red,
    Green,
    Blue
};
console.log(Color);
let favouriteColor: Color = Color.Green; //suprisingly allowed to assign enum member to variable of type enum
console.log("favouriteColor: ", favouriteColor);  // Output: 1
console.log("Color[Green]: ", Color["Green"]);  // Output: 1
console.log("Color[2]: ", Color[2]);  // Output: Blue
console.log("Color[favouriteColor]: ", Color[favouriteColor]);  // Output: Green
Color[1] = "Yellow";  // Allowed to change the value of existing enum member
console.log("Color[1]: ", Color[1]);  // Output: Yellow
console.log(Color);
//Color[3] = "Purple";  // Error. Not allowed to add new enum member because the enum is of a specific type 
Color.Red = 10;  // Allowed to change the value of existing enum member
console.log("Color[10]: ", Color[10]);
console.log(Color);
console.log("typeof Color: ",typeof Color);
console.log("typeof Red: ",typeof(Color.Red));

enum fruit {
    Apple = 1,
    Banana
};
console.log(fruit[0]);  // Output: undefined because there is no enum member with value 0
console.log(fruit[1]);  // Output: Apple
console.log(fruit[2]);  // Output: Banana
console.log(fruit["Apple"]);  // Output: 1

//Arrays
let subjects:String [] = ["History", "Maths", "Hindi", "Biology"];
console.log(subjects[1]); //Maths

let subjects1 = ["History", "Maths", "Hindi", "Biology"];
console.log(subjects1[0]); //History

let subjects2:Array <String> = ["History", "Maths", "Hindi", "Biology"];  //Array is an interface
console.log(subjects2[3]); //Biology

console.log(subjects);
console.log("subjects.length: ",subjects.length);
subjects[4] = "Geography";
console.log(subjects);
console.log("subjects.length: ",subjects.length);

