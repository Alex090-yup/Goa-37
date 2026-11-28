let num = 0
let str = "a"
let bool = true
let lst = ["a", 0, true]

localStorage.setItem("number", num)
localStorage.setItem("string", str)
localStorage.setItem("boolean", bool)
localStorage.setItem("list", lst)

console.log(localStorage.length)

localStorage.removeItem("number")
localStorage.removeItem("string")

let info1 = localStorage.getItem("boolean")
let info2 = localStorage.getItem("list")

console.log(info1)
console.log(info2)