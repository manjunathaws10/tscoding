// Inline type object (TS), will define the datatype explicitly
let student:{ // declaration 
    name:string,
    age:number,
    grade:string,
    getSummary: ()=>string
} = {  // assigning  by using a = 
    name:"scott",
    age:22,
    grade:"A",
    getSummary:function () { // at the time implementation normal function
        return `name is ${this.name} and age is ${this.age} `
        
    },
}

console.log(student.getSummary());

// problem: multiple student object, the structure is same, 
// for everytime structure need to be created, repitativet task here,
// to avoid this problem, we create object using the type aliase. (3rd approach)

