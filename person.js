// function Person() {
//     "use strict";
//     this.name = "";
//     this.lastname = "";
// }

// const person = new Person()
// console.log(person)


const mankind = { 
Person: function () {
    "use strict";
    this.name = "";
    this.lastname = "";
 }
}

const person = new mankind.Person()
console.log(person)
console.log(mankind)






/**
 * PARA EJECUTAR LA PRUEBA EN CONSOLE DE NAVEGADOR  
 * 
window
window.document.title = '<h1>Javascript orientado a object'
window.document.body.innerHTML = "<h1>Javascript OOP</h1>"
 * 
 */