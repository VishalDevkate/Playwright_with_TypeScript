function greet1(name: string, session: string)
{
    console.log(`Hi ${name}, good ${session}`);
}
greet1("ABC", "morning");

function greet2(name: string, session:string):string
{
    return (`Hi ${name}, good ${session}`);
};
let greeting:string = greet2("PQR", "afternoon");  //it is not mandotry to catch the returned value from function
console.log(greeting);

//function with optional parameter
function greet3(name: string, session?: string):string
{
    if(session === undefined)
    {
        return `Hi ${name}`;
    }        
    else
    {
        return `Hi ${name}, good ${session}`;
    }
}
console.log(greet3("Rahul"));
console.log(greet3("Rahul", "night"));

//function expressions
//storing function definition in the variable

let greet4 = function (name: string, session: string)
{
    return (`Hi ${name}, good ${session}`);
}
console.log(greet4("Rohit", "morning"));
let greeting1 = greet4;
greeting1("Amit", "Evening");
console.log(greeting1("Sham", "night"));

//Arrow key functions: short and modern form of function expressions
let greet5 = (name: string, session: string) =>
{
    return `Hi ${name}, good ${session}`;
}
//if the function body has single statement it can be written after arrow key '=>'.
let greet6 = (name: string, session: string) => `Hi ${name}, good ${session}`; 

//Both function expression and arrow key function are variable declaration at L.H.S. and anonymous function at R.H.S.

//Function expressions, arrow functions (often called "arrow key" or "fat arrow" functions because of the => symbol), 
//and anonymous functions are all ways to write functions in TypeScript without using the traditional function myName() {} declaration.
//They overlap heavily: an anonymous function is simply any function without a name, 
// and you use it inside function expressions and arrow functions.

//1. Anonymous Function (The Core Concept)
//An anonymous function is a function that has no name written after the function keyword. 
// You usually create one when you want to pass a quick action into another function (like forEach or setTimeout) and don't need to reuse it elsewhere.
const scores = [80, 90, 100];
// The function inside forEach has NO name — it is an anonymous function
scores.forEach(function (score: number) {
  console.log(`Score: ${score}`);
});

//2. Function Expression (Storing a Function in a Variable)
//A function expression happens when you create an anonymous function and store it inside a variable (const or let), 
// just like storing a string or a number. You call it using the variable's name.
// Storing an anonymous function inside the variable "add"
const add = function (a: number, b: number): number {
  return a + b;
};

console.log(add(5, 4)); // Output: 9

//Key rule: Unlike regular function declarations, you cannot call a function expression before the line where you define it.

//3.Arrow Function (Modern Shorthand)
//An arrow function (written with =>) is a shorter, cleaner way to write a function expression. 
// It drops the function keyword completely and is the most popular style in modern TypeScript 
// and test automation frameworks (like Playwright or Cypress).
// Full arrow function syntax
const multiply = (a: number, b: number): number => {
  return a * b;
};

// One-line shortcut: if there is only 1 line, you can omit { } and "return"
const multiplyShort = (a: number, b: number): number => a * b;

console.log(multiplyShort(4, 2)); // Output: 8

//Anonymous arrow function: You can also pass an arrow function directly without saving it to a variable:
const names = ["Alice", "Bob"];
names.forEach((name: string) => console.log(`Hello, ${name}`));


