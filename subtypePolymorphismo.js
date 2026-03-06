// Subtype
// Polymorphism
//  allows objects with different types but with an inheritance relationship

class Person {
    constructor(name, lastname) {
        this.name = name
        this.lastname = lastname
    }
}

class Programer extends Person {
    constructor(language, name, lastname) {
        super(name, lastname)
        this.language = language
    }
}

const john = new Person('john', 'ray')
const ryan = new Programer('javascript', 'ryan', 'rams')


// console.log(Person)
// console.log(Programer)

console.log(john)
console.log(ryan)

function writeFullName(p) {
    console.log(p.name + " " + p.lastname)
}

writeFullName(john)
writeFullName(ryan)