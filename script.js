const API_KEY =
"f8fedb33d4a897a58bff01d110d2d64e";

const weatherFacts = [

"Lightning is about 5 times hotter than the surface of the Sun.",

"The smell after rain is called Petrichor.",

"No two snowflakes are exactly alike.",

"A cloud can weigh more than a million pounds.",

"The highest temperature ever recorded on Earth was 56.7°C.",

"Raindrops are not actually tear-shaped.",

"The fastest wind speed recorded was over 400 km/h.",

"Antarctica is technically a desert.",

"Thunder can be heard up to 25 km away.",

"Some tornadoes can exceed 480 km/h."

];

const searchBtn = document.getElementById("searchBtn");

const cityInput = document.getElementById("cityInput");

let recentCities =
JSON.parse(
localStorage.getItem("recentCities")
) || [];

let favoriteCities =
JSON.parse(
localStorage.getItem("favoriteCities")
) || [];

const locationBtn =
document.getElementById("locationBtn");

searchBtn.addEventListener("click", async function () {

    const cityName =
cityInput.value.trim();

const formattedCity =
cityName
.toLowerCase()
.split(" ")
.map(word =>
word.charAt(0).toUpperCase() +
word.slice(1)
)
.join(" ");


    if(cityName === ""){

    alert("Please enter a city name");

    return;

}

    const weatherResult = document.getElementById("weatherResult");

    const cityInfoContainer =
document.getElementById("cityInfoContainer");

const aqiContainer =
document.getElementById("aqiContainer");

    const forecastContainer = document.getElementById("forecastContainer");

    const hourlyForecastContainer =
document.getElementById(
"hourlyForecastContainer"
);

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${formattedCity}&appid=${API_KEY}&units=metric`;

    const forecastUrl =
    `https://api.openweathermap.org/data/2.5/forecast?q=${formattedCity}&appid=${API_KEY}&units=metric`;

    weatherResult.innerHTML = `

<div class="loading-card">

<div class="weather-loader">
<i class="fas fa-cloud-sun"></i>
</div>

<h2>Fetching Weather Data</h2>

<p>Please wait while we gather the latest forecast...</p>

</div>

`;

    try {
    
    const response = await fetch(url);

if(!response.ok){

        forecastContainer.style.display = "none";

    hourlyForecastContainer.style.display = "none";

    cityInfoContainer.style.display = "none";

    aqiContainer.style.display = "none";

    const rightSide =
    document.getElementById("rightSide");

    if(rightSide){
        rightSide.style.display = "none";
    }


    weatherResult.innerHTML = `

    <div class="welcome-screen">

    <i class="fas fa-circle-exclamation welcome-icon"></i>

    <h2>City Not Found</h2>

    <p>Please check spelling and try again.</p>

    </div>

    `;

    return;
}

const data = await response.json();

    const forecastResponse = await fetch(forecastUrl);

    const forecastData = await forecastResponse.json();

    if(forecastData.cod != "200"){

        forecastContainer.innerHTML = "<p>No forecast available</p>"

        return;
    }

    let forecastHTML = "";

    for(
let i = 0;
i < forecastData.list.length;
i += 8
){

        const item = forecastData.list[i];

        const forecastDate = new Date(item.dt * 1000);
        
        const day = forecastDate.toLocaleDateString("en-US",{
            weekday:"short"
        }

);

const forecastMain =
item.weather[0].main;

let forecastIcon = "";

if(forecastMain === "Clear"){
    forecastIcon = '<i class="fas fa-sun"></i>';
}
else if(forecastMain === "Clouds"){
    forecastIcon = '<i class="fas fa-cloud"></i>';
}
else if(forecastMain === "Rain"){
    forecastIcon = '<i class="fas fa-cloud-rain"></i>';
}
else if(forecastMain === "Snow"){
    forecastIcon = '<i class="fas fa-snowflake"></i>';
}
else if(forecastMain === "Thunderstorm"){
    forecastIcon = '<i class="fas fa-bolt"></i>';
}
else{
    forecastIcon = '<i class="fas fa-cloud"></i>';
}

        forecastHTML += `
        
        <div class="forecast-card">
        
<p>${day}</p>

${forecastIcon}

<h4>
${Math.round(
item.main.temp
)}°C
</h4>
        
        </div>
        `;  
    }

    let hourlyHTML = "";

for(
let i = 0;
i < Math.min(8, forecastData.list.length);
i++
){

    const item =
    forecastData.list[i];

    const time =
    new Date(item.dt * 1000)
    .toLocaleTimeString(
        "en-US",
        {
            hour:"numeric"
        }
    );

    const temp =
    Math.round(
        item.main.temp
    );

    const icon =
    item.weather[0].icon;

    hourlyHTML += `

<div class="hour-card">

<img
src="https://openweathermap.org/img/wn/${icon}.png"
>

<p>${time}</p>

<h4>${temp}°C</h4>

</div>

`;

}

if(forecastContainer){

forecastContainer.innerHTML = `
<h3>5 Day Forecast</h3>

<div class="forecast-grid">

${forecastHTML}

</div>
`;

forecastContainer.style.display = "block";

}

if(hourlyForecastContainer){
    hourlyForecastContainer.style.display = "block";
}

if(forecastContainer){
    forecastContainer.style.display = "block";
}

if(cityInfoContainer){
cityInfoContainer.style.display = "block";
}

if(aqiContainer){
aqiContainer.style.display = "block";
}

if(hourlyForecastContainer){

hourlyForecastContainer.innerHTML = `
<h3>Hourly Forecast</h3>

<div class="hourly-scroll">

${hourlyHTML}

</div>
`;

hourlyForecastContainer.style.display = "block";

}

    const temperature = data.main.temp;

    const feelsLike = data.main.feels_like;

const tempMin = data.main.temp_min;

const tempMax = data.main.temp_max;

    const humidity = data.main.humidity;

    const pressure = data.main.pressure;

    const visibility = data.visibility / 1000;

    const latitude = data.coord.lat;

const longitude = data.coord.lon;

const aqiUrl =
`https://api.openweathermap.org/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`;

const country = data.sys.country;

const timezone = data.timezone / 3600;

const aqiResponse =
await fetch(aqiUrl);

const aqiData =
await aqiResponse.json();

const aqi =
aqiData.list[0].main.aqi;

let aqiText = "";
let aqiClass = "";

if(aqi === 1){
    aqiText = "Good";
    aqiClass = "aqi-good";
}
else if(aqi === 2){
    aqiText = "Fair";
    aqiClass = "aqi-fair";
}
else if(aqi === 3){
    aqiText = "Moderate";
    aqiClass = "aqi-moderate";
}
else if(aqi === 4){
    aqiText = "Poor";
    aqiClass = "aqi-poor";
}
else{
    aqiText = "Very Poor";
    aqiClass = "aqi-verypoor";
}

    const windSpeed = data.wind.speed;

    const description = data.weather[0].main;

    const sunrise = data.sys.sunrise;

    const sunriseTime = new Date(
    sunrise * 1000
).toLocaleTimeString(
    "en-US",
    {
        hour: "2-digit",
        minute: "2-digit"
    }
);

    const sunset = data.sys.sunset;

    const sunsetTime = new Date(
    sunset * 1000
).toLocaleTimeString(
    "en-US",
    {
        hour: "2-digit",
        minute: "2-digit"
    }
);

    const currentDate = new Date();

    const formattedDate = currentDate.toLocaleDateString(
    "en-US",
    {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }
);

    const formattedTime = currentDate.toLocaleTimeString(
    "en-US",
    {
        hour: "2-digit",
        minute: "2-digit"
    }
);

    document.body.className = "";

    if(description === "Clear"){

        document.body.classList.add("sunny");
    }

    else if (description === "Clouds"){

        document.body.classList.add("cloudy");
    }

    else if(description === "Rain"){

        document.body.classList.add("rainy");
    }

    else if(description === "Snow"){

        document.body.classList.add("snowy");
    }

    let weatherIcon = "";

    if(description === "Clear"){
        weatherIcon = '<i class="fas fa-sun weather-icon"></i>';
    }
    else if(description === "Clouds"){
        weatherIcon = '<i class="fas fa-cloud weather-icon"></i>'
    }
    else if(description === "Rain"){
        weatherIcon = '<i class="fas fa-cloud-rain weather-icon"></i>'
    }
    else if(description === "Snow"){
        weatherIcon = '<i class="fas fa-snowflake weather-icon"></i>'
    }
    else {
    weatherIcon = '<i class="fas fa-cloud weather-icon"></i>';
}

const rightSide =
document.getElementById("rightSide");

if(rightSide){
    rightSide.style.display = "flex";
}

if(formattedCity){

recentCities =
recentCities.filter(
city => city !== formattedCity
);

recentCities.unshift(formattedCity);

recentCities =
recentCities.slice(0,5);

localStorage.setItem(
"recentCities",
JSON.stringify(recentCities)
);

renderRecentSearches();

}

    weatherResult.innerHTML = `

<h2>${data.name}</h2>

<p class="date">${formattedDate}</p>

<p class="time">${formattedTime}</p>

${weatherIcon}

<h3>${description}</h3>

<h1>${temperature}°C</h1>

<p class="feels-like">
Feels Like ${feelsLike}°C
</p>

<button
class="favorite-btn"
onclick="addFavorite('${data.name}')"
>

⭐ Add To Favorites

</button>

<div class="stats-grid">

    <div class="stat-card">
        <i class="fas fa-droplet"></i>
        <p>Humidity</p>
        <h4>${humidity}%</h4>
    </div>

    <div class="stat-card">
        <i class="fas fa-wind"></i>
        <p>Wind</p>
        <h4>${windSpeed} m/s</h4>
    </div>

    <div class="stat-card">
        <i class="fas fa-temperature-low"></i>
        <p>Min Temp</p>
        <h4>${tempMin}°C</h4>
    </div>

    <div class="stat-card">
        <i class="fas fa-temperature-high"></i>
        <p>Max Temp</p>
        <h4>${tempMax}°C</h4>
    </div>

    <div class="stat-card">
        <i class="fas fa-sun"></i>
        <p>Sunrise</p>
        <h4>${sunriseTime}</h4>
    </div>

    <div class="stat-card">
        <i class="fas fa-moon"></i>
        <p>Sunset</p>
        <h4>${sunsetTime}</h4>
    </div>

    <div class="stat-card">
    <i class="fas fa-gauge-high"></i>
    <p>Pressure</p>
    <h4>${pressure} hPa</h4>
</div>

<div class="stat-card">
    <i class="fas fa-eye"></i>
    <p>Visibility</p>
    <h4>${visibility} km</h4>
</div>

</div>

`;

cityInfoContainer.innerHTML = `

<h3>City Info</h3>

<div class="city-info-card">

<p><strong>Country:</strong> ${country}</p>

<p><strong>Latitude:</strong> ${latitude}</p>

<p><strong>Longitude:</strong> ${longitude}</p>

<p><strong>Timezone:</strong> GMT ${timezone >= 0 ? "+" : ""}${timezone}</p>

</div>

`;

aqiContainer.innerHTML = `

<h3>Air Quality</h3>

<div class="aqi-card">

<p><strong>AQI Index:</strong> ${aqi}/5</p>

<p class="${aqiClass}">
${aqiText}
</p>

</div>

`;

const weatherTipContainer =
document.getElementById(
"weatherTipContainer"
);

let weatherTip = "";

if(temperature >= 35){

weatherTip =
"🔥 Stay hydrated and avoid direct sunlight.";

}
else if(description.includes("Rain")){

weatherTip =
"🌧 Carry an umbrella before going out.";

}
else if(description.includes("Cloud")){

weatherTip =
"☁ Pleasant weather for outdoor activities.";

}
else{

weatherTip =
"🌤 Enjoy your day and stay safe.";

}

let humidityFact = "";
let visibilityFact = "";
let pressureFact = "";

if(humidity < 30){

humidityFact = "Dry air conditions.";

}

else if(humidity < 60){

humidityFact = "Comfortable humidity levels.";

}

else{

humidityFact = "High moisture in the air.";

}

if(visibility >= 10){

visibilityFact = "Excellent visibility.";

}

else if(visibility >= 5){

visibilityFact = "Moderate visibility.";

}

else{

visibilityFact = "Low visibility conditions.";

}

if(pressure > 1015){

pressureFact = "Higher than average pressure.";

}

else if(pressure >= 1000){

pressureFact = "Normal atmospheric pressure.";

}

else{

pressureFact = "Slightly below average pressure.";

}

weatherTipContainer.innerHTML = `
<div class="weather-tip">

<h3>🌎 Weather Facts</h3>

<p><strong>Humidity:</strong> ${humidity}%</p>

<p>${humidityFact}</p>

<hr>

<p><strong>Visibility:</strong> ${visibility} km</p>

<p>${visibilityFact}</p>

<hr>

<p><strong>Pressure:</strong> ${pressure} hPa</p>

<p>${pressureFact}</p>

</div>
`;

weatherTipContainer.style.display =
"block";

const randomFact =
weatherFacts[
Math.floor(
Math.random() *
weatherFacts.length
)
];

weatherFactContainer.innerHTML = `

<div class="weather-tip">

<h3>🌍 Did You Know?</h3>

<p>${randomFact}</p>

</div>

`;

weatherFactContainer.style.display =
"block";

}

catch(error){

    console.log(error);

    const forecastContainer =
    document.getElementById("forecastContainer");

    const hourlyForecastContainer =
    document.getElementById("hourlyForecastContainer");

    const cityInfoContainer =
    document.getElementById("cityInfoContainer");

    const aqiContainer =
    document.getElementById("aqiContainer");

    const rightSide =
    document.getElementById("rightSide");

    const weatherTipContainer =
    document.getElementById("weatherTipContainer");

    const weatherFactContainer = document.getElementById("weatherFactContainer");


    if(forecastContainer)
        forecastContainer.style.display = "none";

    if(hourlyForecastContainer)
        hourlyForecastContainer.style.display = "none";

    if(cityInfoContainer)
        cityInfoContainer.style.display = "none";

    if(aqiContainer)
        aqiContainer.style.display = "none";

    if(rightSide){
        rightSide.style.display = "none";
        }

    if(weatherTipContainer){
        weatherTipContainer.style.display = "none";
        }

    if(weatherFactContainer){
    weatherFactContainer.style.display = "none";
        }

    weatherResult.innerHTML = `

<div class="welcome-screen">

<i class="fas fa-wifi welcome-icon"></i>

<h2>Unable to Load Weather</h2>

<p>
Unable to fetch weather data.
Please try again.
</p>

</div>

`;

}
});

cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        searchBtn.click();

    }
});

locationBtn.addEventListener("click", function(){

    if(!navigator.geolocation){

        alert("Geolocation not supported");

        return;
    }

    navigator.geolocation.getCurrentPosition(
        async function(position){

            const lat = position.coords.latitude;

            const lon = position.coords.longitude;

            const geoUrl =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

            try{

                const response =
                await fetch(geoUrl);

                const data =
                await response.json();

                cityInput.value =
                data.name;

                searchBtn.click();

            }

            catch(error){

                console.log(error);

            }

        },

        function(){

            alert(
                "Unable to get location"
            );

        }
    );

});

function searchRecentCity(city){

    cityInput.value = city;

    searchBtn.click();

}

function renderRecentSearches(){

    const recentContainer =
    document.getElementById(
    "recentSearchesContainer"
    );

    let recentHTML =
    "<h3>Recent Searches</h3>";

    recentCities.forEach(city => {

        recentHTML += `

<div
class="recent-city"
onclick="searchRecentCity('${city}')"
>

${city}

</div>

`;

    });

    recentContainer.innerHTML =
    recentHTML;

}


function addFavorite(city){

    if(
        !favoriteCities.includes(city)
    ){

        favoriteCities.push(city);

        localStorage.setItem(
            "favoriteCities",
            JSON.stringify(favoriteCities)
        );

        renderFavorites();

    }

}

function renderFavorites(){

    const favoritesContainer =
    document.getElementById(
    "favoritesContainer"
    );

    let favoritesHTML =
    "<h3>⭐ Favorite Cities</h3>";

    favoriteCities.forEach(city => {

        favoritesHTML += `

<div
class="recent-city"
onclick="searchRecentCity('${city}')"
>

${city}

</div>

`;

    });

    favoritesContainer.innerHTML =
    favoritesHTML;

}

renderFavorites();
renderRecentSearches();