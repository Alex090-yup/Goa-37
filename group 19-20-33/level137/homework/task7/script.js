let user = {
    name: "Nika",
    age: 20,
    city: "Batumi",
    profession: "Developer"
}

localStorage.setItem("object", JSON.stringify(user))
let getUserInfo = JSON.parse(localStorage.getItem("object"))
getUserInfo.age = 21
localStorage.setItem("object", JSON.stringify(getUserInfo))
let getNewUserInfo = JSON.parse(localStorage.getItem("object"))
for(let item in getNewUserInfo){
    console.log(getNewUserInfo[item])
}