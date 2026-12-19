let products = [
    {
        id: 1,
        name: "cap1",
        cat: "cap",
        price: 5.99,
        img: "img/cap1.jpeg"
    },

    {
        id: 2,
        name: "cap2",
        cat: "cap",
        price: 5.99,
        img: "img/cap2.jpeg"
    },

    {
        id: 3,
        name: "cap3",
        cat: "cap",
        price: 6.99,
        img: "img/cap3.jpeg"
    },

    {
        id: 4,
        name: "cap4",
        cat: "cap",
        price: 8.99,
        img: "img/cap4.jpeg"
    },

    {
        id: 5,
        name: "cap5",
        cat: "cap",
        price: 1.99,
        img: "img/cap5.jpeg"
    },

    {
        id: 6,
        name: "shirt1",
        cat: "shirt",
        price: 6.99,
        img: "img/shirt1.jpg"
    },

    {
        id: 7,
        name: "shirt2",
        cat: "shirt",
        price: 7.99,
        img: "img/shirt2.jpg"
    },

    {
        id: 8,
        name: "shirt3",
        cat: "shirt",
        price: 10.99,
        img: "img/shirt3.jpg"
    },

    {
        id: 9,
        name: "shirt4",
        cat: "shirt",
        price: 9.99,
        img: "img/shirt4.jpg"
    },

    {
        id: 10,
        name: "shirt5",
        cat: "shirt",
        price: 11.99,
        img: "img/shirt5.jpg"
    },

    {
        id: 11,
        name: "pants1",
        cat: "pants",
        price: 11.99,
        img: "img/pants1.jpg"
    },

    {
        id: 12,
        name: "pants2",
        cat: "pants",
        price: 11.99,
        img: "img/pants2.jpg"
    },

    {
        id: 13,
        name: "pants3",
        cat: "pants",
        price: 11.99,
        img: "img/pants3.jpg"
    },

    {
        id: 14,
        name: "pants4",
        cat: "pants",
        price: 11.99,
        img: "img/pants4.jpg"
    },

    {
        id: 15,
        name: "pants5",
        cat: "pants",
        price: 11.99,
        img: "img/pants5.jpg"
    },

    {
        id: 16,
        name: "shoes1",
        cat: "shoes",
        price: 20.99,
        img: "img/shoes1.jpg"
    },

    {
        id: 17,
        name: "shoes2",
        cat: "shoes",
        price: 15.99,
        img: "img/shoes2.jpg"
    },

    {
        id: 18,
        name: "shoes3",
        cat: "shoes",
        price: 17.99,
        img: "img/shoes3.jpg"
    },

    {
        id: 19,
        name: "shoes4",
        cat: "shoes",
        price: 13.99,
        img: "img/shoes4.jpg"
    },

    {
        id: 20,
        name: "shoes5",
        cat: "shoes",
        price: 14.99,
        img: "img/shoes5.jpg"
    }
]

let total = document.querySelector(".totalPrice")
let dropDown = document.getElementById("drop")
let productContainer = document.querySelector(".products")
let cart = document.querySelector(".added")

function renderProduct() {
    products.forEach((i) => {
        productContainer.innerHTML += `
            <div class="card">
                <img src="${i.img}" alt="">
                <strong>${i.name}</strong>
                <span>${i.price}$</span>
                <div class="button-div">
                    <button class="addProductBtn">Add to Cart</button>
                </div>
            </div>

        `
    })
}

renderProduct()