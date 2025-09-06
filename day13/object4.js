// crating an object using a class is preferred, most imp aproach
// this is an object oriented feature.
// calss is a blueprint
// to create a class: class keyword is used
var Person = /** @class */ (function () {
    // constructor assign the data to the object, never return any value, 
    // invoked while creating an object
    function Person(ssn, firstName, lastName) {
        this.ssn = ssn;
        this.firstName = firstName;
        this.lastName = lastName;
    }
    Person.prototype.getFullName = function () {
        return "the full name is ".concat(this.firstName, " ").concat(this.lastName);
    };
    ;
    Person.prototype.getDetails = function () {
        return "SSN:".concat(this.ssn, ", Name:").concat(this.getFullName());
    };
    return Person;
}());
// creating an object, we have to pass the value
var person = new Person("560574448926", "Manjunath", "Swamy");
var person2 = new Person("12345612345", "Mahesh", "Kumar");
console.log(person.getFullName());
console.log(person.getDetails());
console.log(person2.getFullName());
console.log(person2.getDetails());
