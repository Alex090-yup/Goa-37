localStorage.setItem("username", "Alex")
localStorage.setItem("email", "alexwilson@gmail.com")
localStorage.setItem("password", "Alex123")

localStorage.removeItem("password")

console.log(localStorage.getItem("username"))
console.log(localStorage.getItem("email"))