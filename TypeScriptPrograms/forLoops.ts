export {};

for(let i=0; i<10; i++)
{
    console.log(i);
}

let subjects:String [] = ["History", "Maths", "Hindi", "Biology"];
console.log(subjects[1]);
for(let i of subjects)
{
    console.log(i);
}

for(let i in subjects)
{
    console.log(i);
    console.log(subjects[i]);
}

subjects.forEach(element => {
    console.log(element);
});

subjects.forEach(function(value,index)
{
 console.log(index, value);
});
    
