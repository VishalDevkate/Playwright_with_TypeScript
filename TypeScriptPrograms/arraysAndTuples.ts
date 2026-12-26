export {};

//two dimentional arrays
let arr10 = [[10,20,30], [12,13,15]];
let arr11:number[][] = [[10,20,30], [12,13,15]];
//let arr12:number[][] = [[10,"twenty",30], [12,13,15]];  //string not allowed in number type array
let arr13:(number|string)[][] = [[10,"twenty",30], [12,13,15]];
console.log(arr13[0][1]);   //twenty
console.log(arr13[1][2]);  //15
console.log(arr13[0][3]); //undefined: JavaScript/TypeScript returns undefined when accessing an out‑of‑range index.

let arr14:number[][] = [[10,20,30], [23,34]];
console.log(arr14[1][2]);   //undefined

console.log("arr15");
//Rows in a 2D array don't need to be the same length. The inner loop uses arr[i].length 
//each time, so it correctly stops at 3 items for the first row and 2 for the second — printing 1 2 3 4 5.
let arr15: number[][] = [[1, 2, 3, 4, 5], [6, 7]];  
for (let i = 0; i < arr15.length; i++) {
  for (let j = 0; j < arr15[i].length; j++) {
    console.log(arr15[i][j]);
  }
}


//heterogenious arrrays
let arr1 = ["ABC", 90, true];

let arr2:[string, number] = ["ABC", 90];

let arr5:(string|number) [] = ["sfsfs", 78, "efsfs", 133];   //Not fixed length. string or number allowed.

let data: (string | number)[] = [5, "ten", 15];
//let data1: (string | number)[] = [5, "ten", 15, true];   //boolean not allowed
let data2: (string | boolean | number) [] = [34];    //allowed as boolean and string are optional
//console.log(data[1].length);   //property length does not present for string or number

let data3: any [] = ["asdasda", true, [], 23]; 
let data4: unknown[] = ["asdasda", true, [], 23];

//Tuple: Fixed size, and sequentially fixed type arrays. The last elements can be made optional with ?.
let arr6: [string, string, number] = ["ABS", "esfsfsf", 34];
let arr7: [string, number, string?] = ["ABS", 34, "esfsfsf" ];
let arr8: [string, number, string?] = ["ABS", 34];
//let arr9: [string, number, string?] = ["ABS", "esfsfsf", 34 ];  //type Order not matching 
//let arr3:[string | number] = ["afaf", 90];   //only 1 element allowed

//let arr4:[string, number] = ["ABC", 90, "PQR"];   //3rd element not allowed in tuple as it is fixed size

let arr16: [string, number, string] = ["ABC", 34, "sdafaf"];
//console.log(arr16[3]);    //error. As tuple is fixed size and accessing index out of bound gives error.

let marks: [string, number][] = [["ABC", 60], ["PQR", 85]];
//let marks: [string, number][] = [["ABC", 60], ["PQR", "ABC"]];  //string can not be assigned to number type
console.log(marks[1][0]);

let arr17: [string, number?] = ["sfaes"];
console.log(arr17.length);   //1

let arr18: [number, number] = [10, 20];
//arr18[0] = "x";  //string can not be assigned to number typw