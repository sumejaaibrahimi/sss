const moviesDiv = document.getElementById("movies");

const movies = [
  {
    name: "Taken",
    directet: "Pierre morel",
    country: "France",
    img: "https://whats-after-the-movie-ti152.sevalla.storage/movies/taken.jpg",
  },
  {
    name: "Cukur",
    directet: "Sinan Ozturk",
    country: "Turkey",
    img: "https://tse3.mm.bing.net/th/id/OIP.cE0iYaIxZd14nOEG_RQGjgHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3",
  },

  {
    name: "Mr.bean",
    directet: "Mel Smith",
    country: "UK",
    img: "https://tse2.mm.bing.net/th/id/OIP.IXDhXaxGrNoOdDbJQ0KvUgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
  },

  {
    name: "IT",
    directet: "Andy.M",
    country: "USA",
    img: "https://tse2.mm.bing.net/th/id/OIP.SrYNjyo6JdrWXTLeNuh3NgHaKT?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  
  
];
function displayMovies() {
  moviesDiv.innerHTML = "";

  movies.forEach((movie) => {
    const div = document.createElement("div");
    div.classList.add("movie");

    div.innerHTML = `<div class="movie-name">Emri:${movie.name}</div>
    <div class="movies-name"> <img src="${movie.img}" class="img"></div>
        <div class="directet">Autori:${movie.directet}</div>
         <div class="country">Vendi:${movie.country}</div>`;
    moviesDiv.appendChild(div);
  });
}

displayMovies();



