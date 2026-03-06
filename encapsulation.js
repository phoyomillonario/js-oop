// OOP
// PRINCIPLES
// at least three principles: encapsulation, inheritance, polymorphism

// ENCAPSULATION
// Concentrate data and functions hiding internal details


function Company(name) {
    let employees = []
    this.name = name

    this.getEmployees = function() {
        return employees
    }

    this.addEmployee = function(employee) {
        employees.push(employee)
    }
}

const company = new Company("coca cola")
const company2 = new Company("pepsi")

console.log(company)
console.log(company2)

company.addEmployee({name: "ryan"})
company.addEmployee({name: "joe"})

console.log(company.getEmployees())
console.log(company2.getEmployees())