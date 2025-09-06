// static in TS (keyword for properties and methods)
/*
Static Variable Shared among all the objects/instances,
to access static

*/
var Students = /** @class */ (function () {
    function Students(sid, sname) {
        this.stId = sid;
        this.stName = sname;
    }
    Students.prototype.displayInfo = function () {
        console.log("Student Name is: ", this.stId);
        console.log("Student Id is: ", this.stName);
        // console.log("Student School Name is: ", this.stSchool)
        // we connot access the static variable using the this keyword
        console.log("Student School Name is: ", Students.stSchool);
    };
    Students.stSchool = "Govt School";
    return Students;
}());
var st1 = new Students(111, "Manjunath");
var st2 = new Students(112, "Manju");
console.log("-------First Student---------");
st1.displayInfo();
console.log("-------Second Student---------");
st2.displayInfo();
