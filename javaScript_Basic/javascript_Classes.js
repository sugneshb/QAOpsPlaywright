class Person 
{
    age = 25
    get Location() //getter method suggested to use get we call the method as property
    {
        return 'Pune';
    }
    //construtor is method which execute by default when we create object of class
    constructor(firstName,lastName)
    {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    //method
    fullname()
    {
        return this.firstName+" "+this.lastName;
    }

}   

/*et person = new Person('Suganesh', 'Bhoir');
console.log(person.age);
console.log(person.Location);
console.log(person.fullname());*/
module.exports = Person;