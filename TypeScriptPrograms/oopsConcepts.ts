export{};
//inheritance
//reduces code
class vehicle
{
    move()
    {
        console.log("vehicle is moving");
    }
}

class swiift extends vehicle
{
    setNoOfWheels()
    {
        console.log("4 wheels for swift");
    }
}

const c1  = new swiift();
c1.move();
c1.setNoOfWheels();

//function overloading
//not supported directly in typescript. but there is workaround
class Employee3
{
    displayEmployee(empId:number, empName: string):void;
    displayEmployee(empId:number, empName: string, empDept:string):void;

    
    displayEmployee(empId:number, empName: string, empDept?:string)
    {
        if(empDept === undefined)
        {
            console.log("empId", empName);
        }
        else
        {
            console.log(empId, empName, empDept);
        }               
    }
}

const emp1 = new Employee3();
emp1.displayEmployee(200, "Akash");
emp1.displayEmployee(201, "Raj", "Admin");

//function overloading with inheritance
class Rectangle
{   
    area(length: number, width: number):number
    {
        return length*width;
    }
}

class Cube extends Rectangle
{
    area(length: number, width: number, sides?:number):number   
    {
        if(sides === undefined) return length*width;
        return length*width*sides;
    }
}

const r = new Cube();
console.log(r.area(3,4)); // 12    
console.log(r.area(3,4,6)); // 72
