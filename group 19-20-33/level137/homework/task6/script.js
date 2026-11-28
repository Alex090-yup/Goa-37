let products = ["Laptop", "Phone", "Tablet"]

localStorage.setItem("array", JSON.stringify(products))

let getProducts = JSON.parse(localStorage.getItem("array"))
getProducts.push("Headphones")

localStorage.setItem("array", JSON.stringify(getProducts))

console.log(JSON.parse(localStorage.getItem("array")))