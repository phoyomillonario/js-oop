// Inheritance
// create a specialized object starting from a general one

// User
//   0 Name
//   0 Lastname

// programador
//   0 Name
//   0 Lastname
//   0 Language

//=======================================================

// function Person() {
//     this.name = ''
//     this.lastname
// }

// function Programmer() {
//     this.language = ''
// }

// Programmer.prototype = new Person()

// console.log(Programmer)
// console.log(Person)

// const person = new Person();
// person.name = 'maria'
// person.lastname = 'perez'
// console.log(person)

// const programmer = new Programmer();
// programmer.name = 'ryan'
// programmer.lastname = 'ray'
// programmer.language = 'javascript'

// console.log(programmer)

//========================================================

class Person {
    constructor(name, lastname) {
        this.name = name
        this.lastname = lastname
        this.age = null
    }
}

class Programmer extends Person {
    constructor(language, name, lastname) {
        super(name, lastname);
        this.language = language
    }
}

const person = new Person('maria', 'perez')

console.log(person)

const programmer = new Programmer('joe', 'mcmillan', 'python')

console.log(programmer)

