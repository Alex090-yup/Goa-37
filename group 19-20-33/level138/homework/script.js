let input = document.querySelector("input")
let addTodoBtn = document.querySelector(".addTodoBtn")
let ul = document.querySelector("ul")

let list = []

addTodoBtn.addEventListener("click", ()=> {
    let text = input.value
    list.push(text)
    localStorage.setItem("todos", JSON.stringify(list))
    input.value = ""
    render()
})

function render() {
    ul.innerHTML = ""
    for(let i of list){
        let li = document.createElement("li")
        let button = document.createElement("button")
        button.textContent = "Delete"
        li.textContent = i
        button.addEventListener("click", ()=> {
            list.splice(list.indexOf(i), 1)
            localStorage.setItem("todos", JSON.stringify(list))
            render()
        })
        li.append(button)
        ul.append(li)
    }
}