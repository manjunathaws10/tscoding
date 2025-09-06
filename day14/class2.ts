// static in TS (keyword for properties and methods)
/*
Static Variable Shared among all the objects/instances, 
to access static 

*/
class Students{
    stId:number;
    stName:string;
    static stSchool:string="Govt School";
    
    constructor(sid:number, sname:string){
        this.stId=sid;
        this.stName=sname;
    }
    displayInfo():void{
        console.log("Student Name is: ", this.stId);
        console.log("Student Id is: ", this.stName);
        // console.log("Student School Name is: ", this.stSchool)
    // we connot access the static variable using the this keyword
    console.log("Student School Name is: ", Students.stSchool)
    // we can access using the class name itself. 

    }
    changeSchoolname

}
let st1=new Students(111, "Manjunath");
let st2=new Students(112, "Manju")
console.log("-------First Student---------");
st1.displayInfo();
console.log("-------Second Student---------");
st2.displayInfo();