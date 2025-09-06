// Inline type object (TS), will define the datatype explicitly
var student = {
    name: "scott",
    age: 22,
    grade: "A",
    getSummary: function () {
        return "name is ".concat(this.name, " and age is ").concat(this.age, " ");
    },
};
console.log(student.getSummary());
// problem: multiple student object, the structure is same, 
// for everytime structure need to be created, repitativet task here,
// to avoid this problem, we create object using the type aliase. (3rd approach)
