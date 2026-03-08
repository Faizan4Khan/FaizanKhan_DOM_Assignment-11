const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

const apiKey = "YOUR_API_KEY";

async function getWeather(city){

    result.innerHTML = "<p class='loading'>Loading...</p>";

    try{

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&appid=275a0afdaa66aa20f01ee930b582fbf2&units=metric`);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

        localStorage.setItem("lastCity", city);

    }catch(error){

        result.innerHTML = "<p class='error'>City not found</p>";

    }
}

function displayWeather(data){

    const cityName = data.name;
    const temp = data.main.temp;
    const desc = data.weather[0].description;
    const humidity = data.main.humidity;

    result.innerHTML = "";

    const cityEl = document.createElement("h2");
    cityEl.textContent = cityName;

    const tempEl = document.createElement("p");
    tempEl.textContent = "Temperature: " + temp + "°C";

    const descEl = document.createElement("p");
    descEl.textContent = "Weather: " + desc;

    const humidityEl = document.createElement("p");
    humidityEl.textContent = "Humidity: " + humidity + "%";

    result.appendChild(cityEl);
    result.appendChild(tempEl);
    result.appendChild(descEl);
    result.appendChild(humidityEl);
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
    }

});

cityInput.addEventListener("keydown", (e) => {

    if(e.key === "Enter"){
        searchBtn.click();
    }

});

window.addEventListener("load", () => {

    const lastCity = localStorage.getItem("lastCity");

    if(lastCity){
        getWeather(lastCity);
    }

});