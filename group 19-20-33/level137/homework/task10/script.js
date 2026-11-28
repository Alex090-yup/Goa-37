let cart = [
    { name: "Laptop", price: 2500 },
    { name: "Mouse", price: 80 },
    { name: "Keyboard", price: 150 }
]

localStorage.setItem("array", JSON.stringify(cart))

let getCart = JSON.parse(localStorage.getItem("array"))

getCart.push({name: "Monitor", price: 700})

let result = getCart.findIndex(item => item.name==="Mouse")
getCart.splice(result, 1)

let result2 = getCart.reduce((acc, curr) => {
    return acc + curr.price
}, 0)

localStorage.setItem("array", JSON.stringify(getCart))

let newGetCart = JSON.parse(localStorage.getItem("array"))

console.log(newGetCart)
console.log(result2)
