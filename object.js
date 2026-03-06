// const person = new Object("hello world")
// console.log(person)

// const person2 = {}
// console.log(person2.constructor === Object)


// ============================================

const user = {
    name: "ryan",
    lastname: "ray",
    age: 40,
    showName() {
        return this.name;
    }
}

// console.log(Object.keys(user))
console.log(Object.values(user))