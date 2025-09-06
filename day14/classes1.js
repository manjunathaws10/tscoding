/*
Classes in type script,

*class name should start with the uppercase- its a standard.

*/
// class structure
var Product = /** @class */ (function () {
    // constructor
    function Product(pId, pCat, pName) {
        this.prodId = pId;
        this.prodCategory = pCat;
        this.prodName = pName;
    }
    // method
    Product.prototype.displayInfo = function () {
        console.log("Product Id: ", this.prodId);
        console.log("Product Category: ", this.prodCategory);
        console.log("Product Name: ", this.prodName);
    };
    return Product;
}());
var p1 = new Product(1, "Electronics", "Adapter");
var p2 = new Product(2, "Beauty ", "Eyeliner");
console.log(p1.prodId);
console.log(p1.prodCategory);
console.log(p1.prodName);
console.log("----------After Changes------------");
p1.prodId = 3;
p1.prodCategory = "Pharmacy";
p1.prodName = "Paracetomol";
p1.displayInfo();
// p2.displayInfo();
