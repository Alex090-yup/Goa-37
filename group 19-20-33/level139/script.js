let board = document.querySelector(".board")
let color = document.querySelector(".color")

for(let i = 0; i<144; i++){
    let pixel = document.createElement("div")
    pixel.className = "pixel"
    pixel.onclick = function(){
        pixel.style.backgroundColor = color.value
    }
    board.append(pixel)
}

function eraser() {
    color.value = "#ffff"
}

function clean() {
    let pixels = document.querySelectorAll(".pixel")
    for(let i = 0; i<pixels.length; i++){
        pixels[i].style.backgroundColor = "#ffff"
    }
}