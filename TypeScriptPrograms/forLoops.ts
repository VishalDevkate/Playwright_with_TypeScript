export {};     //so that same variables are accesible in other classes

for(let i=0; i<10; i++)
{
    console.log(i);
}

let subjects:String [] = ["History", "Maths", "Hindi", "Biology"];
for(let i=0; i<subjects.length; i++)
{
    console.log(subjects[i]);
}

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

subjects.forEach(function(value,index)   //foreach is function
{
 console.log(index, value);
});
    
subjects.forEach(function(items, index)
{
    console.log(items);    //only values
    console.log(index);    //only indexes
})
