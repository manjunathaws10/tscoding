// 1. creating a object using 'object' type,
// TS object type represents all values that are not in primitive tpes.
// let employee: object= {
//     name:"john", 
//     age:30,
//     salary:50000,
//     job:"Engineer"
// }
// let employee: object= {
//     name:"john", 
//     age:30,
//     salary:50000,
//     job:"Engineer",
//     // creating a function inside the object (this will not execute)
//     gerDetails:function():string{
//         return `name is ${this.name}`
//     }
// }
// console.log(typeof employee);
// giving error
// console.log(employee.name);
// ----------------------------------------------------------
// remove the object keyword then it will allow to access the variable inside the object's funciton
var employee1 = {
    name: "john",
    age: 30,
    salary: 50000,
    job: "Engineer",
    // creating a function inside the object (this will not execute)
    getDetails: function () {
        return "name is ".concat(this.name, " and age is ").concat(this.age, " and salary is").concat(this.salary);
    }
};
console.log(typeof employee1);
// accessing an object approach 1: (using dot notation) most used method
// console.log(employee1.name);
// console.log(employee1.getDetails())
// accessing an object approach 2: using (using bracket [] notation)
console.log(employee1["name"], employee1["job"], employee1["salary"]);
console.log(employee1["getDetails"]());
// modify the value of the object.
employee1.job = "Manager";
console.log(employee1.job);
