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

//Incremental or decremental operators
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

//Arithmetic operators
console.log(a+b); //16
console.log(a-b); //6
console.log(a*b); //55
console.log(a/b); //2.2
console.log(a%b); //1
console.log(b**2); //25

//logical operators
let isAdult: boolean = false;
let isCitizen: boolean = true;
//logical and
if(isAdult && isCitizen){
    console.log("can vote");
}
else
{
    console.log("can not vote");
}

//logical or
if(isAdult || isCitizen){
    console.log("can travel in country");
}
else
{
    console.log("can not travel");
}

//comparison operators
let p = 10;
let q = 20;
console.log(`p>q : ${p>q}`); 
console.log(`p<q : ${p<q}`);
console.log(`p>=q : ${p>=q}`);
console.log(`p<=q : ${p<=q}`);
console.log(`p==q : ${p==q}`);

//template literals: allows you to create strings using backticks(`) e.g. multiline string
console.log(`Hi, how are you?
    Me: I am fine.
    Me: thanks!`);

// string interpolation: allows inserting variables or expressions directly into a string using ${}
console.log(`is ${p} greater than ${q} : ${p>q} `);

//ternary operator: alternative for if else
let marks = 60
let result:string = (marks>35) ? "pass": "fail"
console.log(`result is ${result}`);

//with if else
if(marks<35){
    console.log("result is fail");
}else if(marks >35 && marks < 60)
{
    console.log("result is pass");
}else
{
    console.log("result is pass with distinction")
}            
