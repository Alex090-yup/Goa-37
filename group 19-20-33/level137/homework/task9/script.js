let students = [
    { name: "Nika", score: 85 },
    { name: "Gio", score: 92 },
    { name: "Ana", score: 78 },
    { name: "Mariam", score: 95 }
]

localStorage.setItem("array", JSON.stringify(students))

let getStudents = JSON.parse(localStorage.getItem("array"))

getStudents.push({ name: "Luka", score: 88 })
let result = getStudents.find(item => item.name === "Ana")
result.score = 90

localStorage.setItem("array", JSON.stringify(getStudents))

let newGetStudents = JSON.parse(localStorage.getItem("array"))

for(let obj of newGetStudents){
    for(let item in obj){
        console.log(item)
        console.log(obj[item])
    }
}
