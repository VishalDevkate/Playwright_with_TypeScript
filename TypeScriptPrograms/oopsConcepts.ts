export{};
//inheritance
//reduces code
console.log("Demostrating Inheritance");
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

//Polymorphism: can be achieved with either method overloading or method overriding
//function overloading
//not supported directly in typescript. but there is workaround
console.log("Demostrating Polymorphism");
console.log("Function overloading");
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

//method overriding
console.log("Function overriding");
class Animal{
    makesound(){
        console.log("Animal makes sound");
    }
}
class Dog extends Animal{
    makesound(){
        console.log("Dog barks");
    }
}
class Cat extends Animal{
    makesound(){
        console.log("Cat meows");
    }
}
const d = new Dog();
d.makesound();   //Dog barks
const c = new Cat();
c.makesound();   //Cat Meows

//overriding with Compatible Return Types
class Animal1 {
    getAnimal(): Animal1 {
        return new Animal1();
    }
}

class Dog1 extends Animal1 {
    override getAnimal(): Dog1 {    //the keyword override is optional
        return new Dog1();
    }
}

//Abstraction: Showing only necessary details while hiding the complex implementation/unnecessaty things
//Can be achieved through Interface and Abstract classes
//Interface
console.log("Demostrating Abstraction");
console.log("1.Interface")
interface Browser{
    launch():void;
    close():void;
}
class ChromeBrowser implements Browser{
    launch():void{
        console.log("launching chrome browser");
    }
    close(): void {
        console.log("closing chrome browser");
    }
}
const brsr1 = new ChromeBrowser();
brsr1.launch();
brsr1.close();

//Abstract classes
console.log("Abstract classes")
abstract class Payment{
    abstract processPayment(amount:number):void;
    displayPaymentProcessing(){
        console.log("Payment is processing");
    }
}
class UPI extends Payment{
    processPayment(amount:number) {
        console.log(`UPI payment for $${amount}`);
    }
}
class CreditCard extends Payment{
    processPayment(amount: number) {
        console.log(`Credit card payment for $${amount}`);
    }
}
const p1 = new UPI();
p1.processPayment(200);
p1.displayPaymentProcessing();

const p2 = new CreditCard();
p2.processPayment(400);
p2.displayPaymentProcessing();

//Encapsulation and access modifiers
class Company{
    private GSTNumber="GSTIN15003444141";
    public companyAddress="20, high street";
    protected headcount = 100;

    public getGSTNumber(){
        console.log(this.GSTNumber);
    }
    public setGSTNumber(newGSTNumber:string){
        this.GSTNumber = newGSTNumber;
    }
}
class Employee4 extends Company{
    public getCompanyHeadcount(){
        console.log(this.headcount);
    }
}
const comp1 = new Company();
//console.log(comp1.GSTNumber);  //not allowed
comp1.getGSTNumber();
comp1.setGSTNumber("GSTIN322525252522");
comp1.getGSTNumber();

const emp4 = new Employee4();
emp4.getCompanyHeadcount();
emp4.getGSTNumber();  //still old value, because earlier we updated only for comp1 object


