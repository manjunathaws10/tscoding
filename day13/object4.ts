// crating an object using a class is preferred, most imp aproach
// this is an object oriented feature.
// calss is a blueprint

// to create a class: class keyword is used
class Person{
    ssn:string;
    firstName:string;
    lastName:string;
// constructor assign the data to the object, never return any value, 
// invoked while creating an object

    constructor(ssn:string, firstName:string, lastName:string){
        this.ssn=ssn;
        this.firstName=firstName;
        this.lastName=lastName;
    }

getFullName():string{
    return `the full name is ${this.firstName} ${this.lastName}`
};
getDetails():string{
    return `SSN:${this.ssn}, Name:${this.getFullName()}`
}

}
// creating an object, we have to pass the value

let person = new Person("560574448926", "Manjunath", "Swamy");
let person2=new Person ("12345612345", "Mahesh", "Kumar" );

// getting the details from the object

console.log(person.getFullName());
console.log(person.getDetails());
console.log(person2.getFullName());
console.log(person2.getDetails());