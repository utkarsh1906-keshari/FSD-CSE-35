// this = reference to the object where THIS is used
//           (the object depends on the immediate context)
// this keyword is used to access the properties and methods of an object
// this keyword does not work with arrow functiions

const person1 = {
    name: "Spongebob",
    favFood: "hamburgers",
    // sayHello: function(){console.log(`Hi! I am ${name}`)},
    sayHello: function(){console.log(`Hi! I am ${this.favFood}`)},
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)}
}
const person2 = {
    name: "Patrick",
    favFood: "pizza", 
    sayHello: function(){console.log(`Hi! I am ${this.favFood}`)},
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)}
}

person1.eat();
person2.eat();