let str1: string = "     Hi! How are you?  "
console.log(str1);
console.log("length: ",str1.length);

console.log("Uppercase: ",str1.toUpperCase());
console.log("Lowercase: ",str1.toLowerCase());
//strings are immutable. So any operation on strings forms a new string.
str1.concat("Good to see you.");
console.log(str1);   //     Hi! How are you?  
let str2 = str1.concat("Good to see you.");
console.log(str2);   //     Hi! How are you?  Good to see you. 

let str3 = str1.trim();
console.log(str1);    //     Hi! How are you?   
console.log(str3);    //Hi! How are you?
console.log(str1.trimEnd());   //     Hi! How are you?
console.log(str1.trimStart());   //Hi! How are you?

console.log(str1.includes("you"));  //true 
console.log(str1.includes("HI"));   //false

console.log(str3.slice(0,4)) //0,1,2,3  ->Hi! .....this is from str3
console.log(str3.slice(4,9)) //4,5,6,7,8 ->How a 

let strarr1 = str3.split(" ");
console.log(strarr1);
let strarr2 = str1.split(" ");
console.log(strarr2);
console.log(str3.split("o"));