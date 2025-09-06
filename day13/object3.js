// using 'type' aliases (only in TS)
var book1 = {
    name: "learn java",
    price: 300,
    getInfo: function () {
        return "".concat(this.name, " costs").concat(this.price);
    }
};
console.log(book1.name);
console.log(book1.price);
console.log(book1.getInfo());
var book2 = {
    name: "Python",
    price: 500,
    getInfo: function () {
        return "".concat(this.name, " costs around ").concat(this.price);
    }
};
// console.log(book2.name);
// console.log(book2.price);
// console.log(book2.getInfo());
for (var i in book2) {
    console.log(book2.name);
    console.log(book2.price);
}
var candidate1 = {
    name: "Manjunath",
    age: 28,
    phone: 7676870010,
    email: "manju@gmail.com",
    getContactInfo: function () {
        return "".concat(this.name, " contact number is ").concat(this.phone);
    },
    getPersonalInfo: function () {
        return "".concat(this.name, " age is ").concat(this.age);
    }
};
console.log(candidate1.getPersonalInfo());
console.log(candidate1.getContactInfo());
