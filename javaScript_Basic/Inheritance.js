const Person = require('../javaScript_Basic/javascript_Classes.js');
//extends keyword is used to inherit the properties of parent class to child class
class Pet extends Person
{

    get Location() //overriding the parent class method
    {
        return 'BlueCross';
    }
    //Both parent & child have same constructor
    constructor(firstName,lastName)
    {
        //call parent class constructor
        super(firstName,lastName);
    }
    
}
let pet = new Pet('babu','bhoi');
console.log(pet.fullname());
console.log(pet.Location);