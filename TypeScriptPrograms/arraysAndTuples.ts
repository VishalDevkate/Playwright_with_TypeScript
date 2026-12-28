export {};

//Arrays are mutable
let array1 = ["ABC", "PQR", "XYZ"];
array1.push("LMN");
console.log(array1);  //"ABC", "PQR", "XYZ",  "LMN"
array1.push("XX", "YY", "KK");  //"ABC", "PQR", "XYZ",  "LMN", "XX", "YY", "KK"
let lastArray1element = array1.pop()   //"ABC", "PQR", "XYZ",  "LMN", "XX", "YY"  
console.log(`lastArray1element: ${lastArray1element}`);  //KK  ...pop returns the removed entry

let firstElement = array1.shift();  //"ABC", "PQR", "XYZ",  "LMN", "XX", "YY"
console.log(array1, `firstElement removed: ${firstElement}`);   //"PQR", "XYZ",  "LMN", "XX", "YY"   firstElement removed: "ABC"
array1.unshift("AA");
console.log(array1);  //'AA', 'PQR', 'XYZ', 'LMN', 'XX', 'YY'
array1.unshift("CC", "BB");   
console.log(array1)   //"CC", "BB", "AA", "PQR", "XYZ",  "LMN", "XX", "YY"
console.log("array1 length: ",array1.length); //8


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
//arr18[0] = "x";  //string can not be assigned to number type

//Tuple with rest parameter:
//Regular Tuple: Has an exact, strict number of items.
let arr19: [number, string, string, string] = [3, "red", "blue", "green"];
//Rest parameter eliminates the need of writing many data types. Allows zero or more extra items of a specific type.
let arr20: [number, ...string[]] = [3, "red", "blue", "green"]; 
let arr21: [number, ...string[]] = [3];  //0 string Allowed

//Where Can You Put the Rest Parameter?
//Unlike older versions of TypeScript, modern TypeScript lets you put the ... rest element at the beginning, middle, or end of a tuple.
// At the end (Most common)
type StringAndNumbers = [string, ...number[]];
const a: StringAndNumbers = ["Hello", 1, 2, 3];

// At the beginning
type BooleansAndString = [...boolean[], string];
const b: BooleansAndString = [true, false, "Done"];

// In the middle
type StartMiddleEnd = [string, ...number[], boolean];
const c: StartMiddleEnd = ["Start", 10, 20, 30, true];

//Using It in Functions (Why it’s called a "Rest Parameter")
//In JavaScript and TypeScript, functions use ...args to gather extra arguments into an array. Tuples with rest parameters let you give strict types to those function arguments.
//typescript
// The function expects:
// 1. A string (eventName)
// 2. Any number of numbers (...scores)
function logScores(...args: [string, ...number[]]) {
  const [eventName, ...scores] = args;
  console.log(`Event: ${eventName}`);
  console.log(`Scores: ${scores.join(", ")}`);
}

logScores("Math Quiz", 85, 90, 100); // Works!
logScores("Pop Quiz");               // Works! (0 scores is allowed)
// logScores(85, 90);                // Error! First item must be a string.

// Key Rules to Remember for Tuple with Rest parameter:
// 1. Only one rest parameter: You cannot have two ... elements in the same tuple (e.g., [...string[], ...number[]] is invalid because TypeScript wouldn't know where strings end and numbers begin).
// 2. Must be an array type: Whatever follows ... must be an array type, like ...string[] or ...boolean[].
// 3. Optional items can't follow it: You cannot put an optional item (string?) after a rest parameter.

//Tuple with Spread:
// A tuple with spread (officially called Variadic Tuple Types in TypeScript) lets you unpack one tuple type inside another tuple type using ... (three dots).
// Think of it like unpacking boxes: if you have a small box of items ([string, number]) 
// and you want to dump its contents directly into a bigger box alongside a boolean, you use ... to merge them into one flat list.

// 1. Rest vs. Spread in Tuples (The Difference)
// Since both use ..., it helps to see how they differ:
// • Rest (...number[]) collects an unknown number of items of the same type (like a flexible list).
// • Spread (...OtherTuple) unpacks a known tuple type into another tuple to combine them.
// Define a reusable base tuple
type UserIdAndName = [number, string];
// SPREAD it into a new tuple to add an extra boolean at the end
type ActiveUser = [...UserIdAndName, boolean];
// ActiveUser is now identical to: [number, string, boolean]
const user: ActiveUser = [101, "Alice", true];
console.log(user);

// 2.Combining Multiple Tuples Together
// You can spread multiple tuple types into one larger tuple, in any order you want.
type Coordinates = [number, number];
type Label = [string];
// Combine them into [string, number, number, boolean]
type MapPin = [...Label, ...Coordinates, boolean];
const pin: MapPin = ["Home", 18.52, 73.85, true];
console.log(pin);

// 3. Using Spread with Generics (The Real Superpower)
// Imagine you have a function that takes any list of test data and simply sticks a "PASS" tag at the front.
// 1. <T extends unknown[]>
//    "T" is just a nickname for WHATEVER tuple you pass in.
//    "extends unknown[]" just means "T must be a list/tuple".

// 2. (testData: [...T]): [string, ...T]
//    Input:  A tuple of type T
//    Output: A new tuple starting with a string, followed by everything inside T

function markAsPassed<T extends unknown[]>(testData: [...T]): [string, ...T] {
  return ["PASS", ...testData];
}

// --- Let's test it! ---

// Example A: We pass a 1-item tuple: [number]
const test1 = markAsPassed([200]); 
// T becomes [number]
// Output is [string, number] -> ["PASS", 200]
console.log(test1);

// Example B: We pass a 2-item tuple: [string, boolean]
const test2 = markAsPassed(["Login Test", true]); 
// T becomes [string, boolean]
// Output is [string, string, boolean] -> ["PASS", "Login Test", true]
console.log(test2);

//API Automation Example
//Suppose you want a helper that builds API request details. Every request needs a Base URL (string) at the front, 
// followed by whatever extra parameters that specific API needs.
// This helper takes ANY tuple of extra parameters (T) 
// and puts the baseUrl in front of them.
function buildApiRequest<T extends unknown[]>(...extraParams: T): [string, ...T] {
  const baseUrl = "https://store.com";
  return [baseUrl, ...extraParams];
}

// Step 1: Call it with NO extra parameters
const req1 = buildApiRequest();
// 1. What is T?  [] (empty tuple)
// 2. What is [string, ...T]?  [string]
// 3. Value of req1: ["https://store.com"]
console.log(req1);

// Step 2: Call it with an endpoint and a page number
const req2 = buildApiRequest("/products", 2);
// 1. What is T?  [string, number]
// 2. What is [string, ...T]?  [string, string, number]
// 3. Value of req2: ["https://store.com", "/products", 2]
console.log(req2);

// Step 3: Destructure safely!
const [url, endpoint, page] = req2;
// TypeScript knows:
// url      is a string
// endpoint is a string
// page     is a number (so you can do page + 1 without errors!)

// Whenever you get stuck reading generic tuple spread, read it from left to right using these three translations:
// 1. <T extends unknown[]> → "Let T stand for whatever tuple of values comes in."
// 2. ...items: T → "Catch all incoming values and store their exact types in T."
// 3. [string, ...T] → "Create a new tuple: put a string first, then dump everything from T right after it."

