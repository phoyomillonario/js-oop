const company = {
    name: "Comercial Económico",
    employees: []
}

class person {
    constructor(name, lastname) {
        this.name = name
        this.lastname = lastname
    }
}

const john = new person('john', 'ray')
const maria = new person('maria', 'perez')

company.employees.push(john)
company.employees.push(maria)

console.log(maria)
console.log(john)

console.log(company)
