class person {
    constructor(name, lastname) {
        this.name = name
        this.lastname = lastname
    }
}

const john = new person('john', 'ray')
const maria = new person('maria', 'perez')

// relation
maria.parent = john;

console.log(maria)
console.log(john)
