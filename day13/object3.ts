// using 'type' aliases (only in TS)

type product={
    name:string,
    price:number,
    getInfo: ()=>string
};

let book1:product=
{
name:"learn java",
price:300,
getInfo: function(){
    return `${this.name} costs${this.price}`;
}
}
console.log(book1.name)
console.log(book1.price)
console.log(book1.getInfo())

let book2:product={
    name:"Python",
    price:500,
    getInfo: function (){
        return `${this.name} costs around ${this.price}`
    }
}
// console.log(book2.name);
// console.log(book2.price);
// console.log(book2.getInfo());
for (let i in book2){
    console.log(book2.name);
    console.log(book2.price);
}

// intersection type

type personal= {
    name:string;
    age:number
};

type contact={
    email:string,
    phone:number
}

type candidate= personal & contact &{
    getContactInfo:()=>string;
    getPersonalInfo:()=>string;
}

let candidate1: candidate={
    name:"Manjunath",
    age:28,
    phone:7676870010,
    email:"manju@gmail.com",

    getContactInfo:function() {
        return `${this.name} contact number is ${this.phone}`;     
    },
    getPersonalInfo:function(){
        return `${this.name} age is ${this.age}` ;
    } 

}
console.log(candidate1.getPersonalInfo());
console.log(candidate1.getContactInfo());
