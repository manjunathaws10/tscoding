var Student1 = /** @class */ (function () {
    // constructor
    function Student1(sId, sName, sCat) {
        this.studentId = sId;
        this.studentGrade = sCat;
        this.studentName = sName;
    }
    // method
    Student1.prototype.displayInfo = function () {
        console.log("StudentId: ", this.studentId);
        console.log("studentGrade: ", this.studentGrade);
        console.log("studentName: ", this.studentName);
    };
    return Student1;
}());
var ss1 = new Student1(1, "Manjunath");
var ss2 = new Student1(2, "Manju", "B");
console.log("--------- Before Changes -----------");
ss1.displayInfo();
ss2.displayInfo();
console.log("--------- After Changes -----------");
// this line of code is giving an error reason: student id is readonly property
// s1.studentId=3; 
