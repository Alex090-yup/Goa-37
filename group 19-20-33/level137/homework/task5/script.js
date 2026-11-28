let movies = ["Avatar", "Titanic", "Interstellar", "Inception"]

localStorage.setItem("array", JSON.stringify(movies))

let getMovies = JSON.parse(localStorage.getItem("array"))

for (let item of getMovies){
    console.log(item)
}