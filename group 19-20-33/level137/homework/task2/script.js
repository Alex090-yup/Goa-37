let name = "Goga"
let age = 25
let city = "Tbilisi"

localStorage.setItem("name", name)
localStorage.setItem("age", age)
localStorage.setItem("city", city)

let getName = localStorage.getItem("name")
let getAge = localStorage.getItem("age")
let getCity = localStorage.getItem("city")

console.log(`My name is ${getName}.`)
console.log(`I am ${getAge} years old.`)
console.log(`I live in ${getCity}.`)