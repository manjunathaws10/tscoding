class Student{
    readonly studentId:number;
    studentGrade?:string; // optional propety
    studentName:string;

    // constructor
constructor(sId:number, sName:string,  sCat?:string){ // optional property should be last
    this.studentId=sId;
    this.studentGrade=sCat;
    this.studentName=sName;
}
    // method
    displayInfo():void{
        console.log(`StudentId: `, this.studentId);
        console.log("studentGrade: ", this.studentGrade);
        console.log("studentName: ", this.studentName);
    }
}

let s1=new Student(1,"Manjunath");
let s2=new Student(2, "Manju", "B");
console.log("--------- Before Changes -----------");
s1.displayInfo();
s2.displayInfo();
console.log("--------- After Changes -----------");
// this line of code is giving an error reason: student id is readonly property
// s1.studentId=3; 

