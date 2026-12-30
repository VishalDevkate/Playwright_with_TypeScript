export{};
//Exception Handling

let arr1 : number[] = [10, 20, 30, 40];
try{
    console.log(arr1[4].toString());
}catch(e){
    console.log((e as Error).message);    //try (e as Error).stack
}finally{
    console.log("executing finally block");
}

//Another example
function divide(a: number, b: number): number {
    if (b === 0) {
        throw new Error('Cannot divide by zero');
    }

    return a / b;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log('Error occurred:', error);
} finally {
    console.log('Execution completed');
}
