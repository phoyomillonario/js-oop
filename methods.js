function showFullName() {
    return "Ryan Ray"
}

const user = {
    name: "Ryan",
    lastname: "Perez",
    age: 30,
    showFullName() {
        return this.name +" "+ this.lastname
    }

}

console.log(user.showFullName())

const account = {
    number: "asdadesh125",
    amount: 100,
    deposit(quantity) {
        this.amount = this.amount + quantity
    },
    withdraw(quantity) {
        this.amount = this.amount - quantity
    }
}

account.deposit(100)
account.deposit(50)
account.deposit(10)
console.log(account)

account.withdraw(10)
account.withdraw(200)
account.withdraw(10)
console.log(account)