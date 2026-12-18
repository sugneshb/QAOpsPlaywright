//object is collection of Property
let person = {
    firstName : 'Suganesh',
    lastName : 'Bhoir',
    age : 28,
    fullname : function() //you can use function also
    {
        return this.firstName+" "+this.lastName;
    }
}
console.log(person.age);
//another method
console.log(person['firstName']);
//override
person.firstName = 'sug';
console.log(person.firstName);

//add at runtime
person.gender = 'male';//create if not there
console.log(person.gender);

//delete property
delete person.gender;
console.log(person);

//proprty exist 
console.log('gender' in person); //gives true or false

//itearte object
for(let key in person)
{
    console.log(person[key]);//for only gives value of property
}
console.log(person.fullname());//call function of object