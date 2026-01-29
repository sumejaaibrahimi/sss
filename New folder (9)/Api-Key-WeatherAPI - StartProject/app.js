let apiKey = "df47f93eb09f4f87925134536251011";

let input = document.getElementById("cityInput");
let btn = document.getElementById("searchBtn");
let cityName = document.getElementById("cityName");
let description = document.getElementById("description");
let temperature = document.getElementById("temperature");
let weatherDiv = document.querySelector(".weather");
let icon = document.getElementById("icon");


/*

*/
btn.addEventListener("click", () => {
  let city = input.value.trim();
  if (!city) {
    alert("Ju lutem shkruani emrin e nje qyteti");
    return;
  }

  fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.error) {
        alert("City ose API key nuk jane te shenuara ne rregull: " + data.error.message);
        cityName.textContent = "";
        description.textContent = "";
        temperature.textContent = "";
        icon.src = "";
        weatherDiv.className = "weather";
        return;
      }

      cityName.textContent = data.location.name + ", " + data.location.country;
      description.textContent = data.current.condition.text;
      temperature.textContent = data.current.temp_c + "°C";
      icon.src = "https:" + data.current.condition.icon;

      weatherDiv.className = "weather";
      let condition = data.current.condition.text.toLowerCase();

      if (condition.includes("sun") || condition.includes("clear")) {
        weatherDiv.classList.add("sunny");
      } else if (condition.includes("rain") || condition.includes("drizzle")) {
        weatherDiv.classList.add("rainy");
      } else if (condition.includes("cloud")) {
        weatherDiv.classList.add("cloudy");
      } else if (condition.includes("snow") || condition.includes("sleet")) {
        weatherDiv.classList.add("snow");
      }
    })
    .catch((err) => {
      console.log(err);
      alert("Error fetching weather data.");
    });
});
