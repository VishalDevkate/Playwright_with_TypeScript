//Demostrating loose and strict equality operators in TypeScript
let num1: number = 10;
let num2: string = "10";
console.log("num1 == num2: ", num1 == num2);  // true because loose equality operator performs type coercion
console.log("num1 === num2: ", num1 === num2);  // false because strict equality operator does not perform type coercion

//with string
let str1: string = "Hello";
let str2: string = "hello";
console.log("str1 == str2: ", str1 == str2);    //false because case sensitive
console.log("str1 === str2: ", str1 === str2);  //false    

//Arithmetic operators
let b = 5;
console.log(b++); //5
console.log(b); //6

console.log(b--); //6
console.log(b);  //5

console.log(++b); //6
console.log(--b); //5

let a = 10;
console.log(a+=1); //11
console.log(a);  //11

let total = 10;
total += 5;
console.log(total);  //15

console.log(a+b); //16
console.log(a-b); //6
console.log(a*b); //55
console.log(a/b); //2
console.log(a%b); //1
console.log(b**2); //25

