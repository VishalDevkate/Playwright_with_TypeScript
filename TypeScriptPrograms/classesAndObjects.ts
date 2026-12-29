export{};
class MNGLApplicationForm
{
    //let companyName: string = "MNGL";  //Compilation error    
    companyName: string = "MNGL";
    TypeOfConnection = "PipedGas";

    consumerName: string = "";
    consumerType: string = "";   //Home/Commercial
    consumerAddress: string = "";
}
const appl1 =new MNGLApplicationForm();
console.log(appl1);
appl1.consumerName = "ABC";
appl1.consumerAddress = "70, 2nd street";
console.log(appl1);
appl1.consumerType = "Home";
appl1.TypeOfConnection = "Cylinder";   //this attribute should be made readonly
console.log(appl1);

const appl2 = new MNGLApplicationForm();
appl2.consumerName = "LMN";
appl2.consumerType = "Commercial";
console.log(appl2);

class MNGLApplicationForm1
{
    readonly companyName = "MNGL";          //making an attribute readonly for all objects
    readonly connectionType = "piped";

    consumerName: string;     //allowed to keep without assigning value only if assigning in constructor.
    consumerType: string;     //Home/Commercial
    consumerAddress: string;

    //only single constructor allowed.
    //constructor method does not have class name. only keyword constructor.
    constructor(consumerName: string, consumerType: string, consumerAddress: string)
    {   
        this.consumerName = consumerName;
        this.consumerType = consumerType;
        this.consumerAddress = consumerAddress;
    }
}

const appl3 = new MNGLApplicationForm1("PQR", "Commercial", "13, M.G. Road");
console.log(appl3);
//appl2.connectionType = "Cylinder" //can not change readonly property
appl3.consumerAddress = "43, high street";
console.log(appl3);

class Test {
    count = 10;

    display(): void {
        let count = 20;

        console.log(count);       //20  local variable
        console.log(this.count);  //10  object property
    }
}

new Test().display();

//Use static when a property belongs to the class itself rather than individual instances.
class Employee {
    static company: string = "Microsoft";
    name: string = "ABC";
}

console.log(Employee.company);

//Remember these three rules:
// 1. static = Belongs to the class.
// 2. readonly = Cannot be reassigned after initialization.
// 3. static readonly = Class-level constant-like property.

// For Playwright framework development, a useful rule of thumb is:
// Use static for shared class-level state or utility methods.
// Use readonly for instance properties such as page locators or object identifiers.
// Use static readonly for fixed class-level constants.

class Employee1 {
    static readonly COMPANY = "Microsoft";  //Application constants
    static MAX_EMPLOYEES = 100;    //
    readonly employeeId: number;   
    name: string;

    constructor(id: number, name: string) {
        this.employeeId = id;
        this.name = name;
    }
}

const emp1 = new Employee1(101, "Vishal");
const emp2 = new Employee1(102, "Rahul");

emp1.name = "Amit";       // Allowed
console.log(`emp1.name : ${emp1.name}`);
//emp1.employeeId = 200;    // Compilation error or run npx tsc --noEmit classesAndObjects.ts && npx tsx classesAndObjects.ts 
console.log(`emp1.employeeId : ${emp1.employeeId}`);

//Test automation example
class TestConfig {

    // Shared and changeable
    static environment = "QA";

    // Shared(class property) and fixed
    static readonly DEFAULT_TIMEOUT = 30000;

    // Instance-specific(object property) and fixed
    readonly testId: string;

    constructor(testId: string) {
        this.testId = testId;
    }
}

const test1 = new TestConfig("TC001");
const test2 = new TestConfig("TC002");

// Static property
TestConfig.environment = "UAT";

// Static readonly property
console.log(TestConfig.DEFAULT_TIMEOUT);

// Instance readonly property
console.log(test1.testId);
console.log(test2.testId);

//classes with methods
class Employee2{

    static readonly companyName: string = "ABC ltd.";
    readonly employeeId:number;
    employeeDept: string;

    constructor(empId:number, empDept:string){
        this.employeeId = empId;
        this.employeeDept = empDept;
    }

    displayEmployee(){   //keyword function is not used while defining function in class
        let employeeDept = "IT";
        //console.log(`employeeId: ${employeeId}`);   //compilation error, need to access with this
        console.log(`this.employeeId: ${this.employeeId}`);
        console.log(`employeeDept: ${employeeDept}`); //IT
        console.log(`this.employeeDept: ${this.employeeDept}`); //objects employeeDept property value at the time of calling this method
    }

    changeEmployeeDept(empDept:string){
        this.employeeDept = empDept;
    }
}

const emp3 = new Employee2(100, "FInance");
console.log(emp3);
emp3.changeEmployeeDept("Admin");
console.log(emp3);
emp3.displayEmployee();

//making a parameter optional
class Employee3
{
    empId: number;
    empName: string;
    empDept?: string;

    constructor(empId:number, empName: string, empDept?:string)
    {
        if(empDept === undefined)
        {
            this.empId = empId;
            this.empName = empName;
        }
        else
        {
            this.empId = empId;
            this.empName = empName;
            this.empDept = empDept;
        }
    }
}

const emp4 = new Employee3(200, "Akash");
console.log(emp4);
const emp5 = new Employee3(201, "Raj", "Admin");
console.log(emp5);
