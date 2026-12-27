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
//stroring function definition in the variable

let greet4 = function (name: string, session: string)
{
    return (`Hi ${name}, good ${session}`);
}
console.log(greet4("Rohit", "morning"));
let greeting1 = greet4;
greeting1("Amit", "Evening");
console.log(greeting1("Sham", "night"));