const countriesDiv = document.getElementById("countries");

//Formati json
const countries = [
  {
    name: "Kosova",
    population: "1.8milione",
    capital: "Prishtina",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiAG1O-4u0qXazeU1U4gknaMAM9Mnm8Rn9fA&s",
  },
  {
    name: "Shqiperia",
    population: "2.8milione",
    capital: "Tirana",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiAG1O-4u0qXazeU1U4gknaMAM9Mnm8Rn9fA&s",
  },
  {
    name: "Mali i Zi",
    population: "1milione",
    capital: "Podgorica",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiAG1O-4u0qXazeU1U4gknaMAM9Mnm8Rn9fA&s",
  },
];
function displayCountries() {
  countriesDiv.innerHTML = "";

  countries.forEach((country) => {
    const div = document.createElement("div");
    div.classList.add("country");

    div.innerHTML = `<div class="country-name">Shteti:${country.name}</div>
    <div class="country-name"> <img src="${country.img}" class="flag"></div>
        <div class="population">Shteti:${country.population}</div>
         <div class="capital">Kryeqyteti:${country.capital}</div>`;
    countriesDiv.appendChild(div);
  });
}

displayCountries();



