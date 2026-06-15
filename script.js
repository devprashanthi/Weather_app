
let searchBtn = document.getElementById("searchBtn");

let apiKey = "0b5a2a16ed22081fc7bae72b696728cc";

searchBtn.addEventListener("click", async function () {

    let unit = document.getElementById("unitSelect").value;
    let city = document.getElementById("cityInput").value;
    getForecast(city,unit);
    let apiKey = "0b5a2a16ed22081fc7bae72b696728cc";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`;

    let response = await fetch(url);
    let data = await response.json();

    console.log(data); // IMPORTANT for debugging

    if (data.cod == 200) {
        document.getElementById("cityName").innerText = data.name;
            let tempEmoji = "";
                if (data.main.temp <= 10) tempEmoji = "❄️";
                else if (data.main.temp <= 25) tempEmoji = "🌤️";
                else tempEmoji = "🔥";

        document.getElementById("temp").innerText = `${data.main.temp}°C ${tempEmoji}`;

            let conditionEmoji = "";
                switch (data.weather[0].main.toLowerCase()) {
                case "clear": conditionEmoji = "☀️"; break;
                case "clouds": conditionEmoji = "☁️"; break;
                case "rain": conditionEmoji = "🌧️"; break;
                case "snow": conditionEmoji = "🌨️"; break;
                case "thunderstorm": conditionEmoji = "⛈️"; break;
                default: conditionEmoji = "🌍";
            }

        document.getElementById("condition").innerText = `${data.weather[0].main} ${conditionEmoji}`;

            let condition = data.weather[0].main.toLowerCase();
            let body = document.body;
                switch (condition) {
                case "clear": body.style.background = "linear-gradient(to right, #fbc2eb, #a6c1ee)"; break;
                case "clouds": body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)"; break;
                case "rain": body.style.background = "linear-gradient(to right, #74ebd5, #ACB6E5)"; break;
                case "snow": body.style.background = "linear-gradient(to right, #e0eafc, #cfdef3)"; break;
                default: body.style.background = "linear-gradient(to right, #74ebd5, #ACB6E5)";
            }
            let unitSymbol = unit === "metric" ? "°C" : "°F";

        document.getElementById("temp").innerText = `${data.main.temp}${unitSymbol} ${tempEmoji}`;
        document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `🌬️ Wind: ${data.wind.speed} m/s`;
        document.getElementById("extra").innerText = 
               `🌅 Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()} | 
                🌇 Sunset: ${new Date(data.sys.sunset * 1000).toLocaleTimeString()} | 
                🤔 Feels like: ${data.main.feels_like}${unitSymbol}`;

                let icon = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;
        
        document.getElementById("errorMsg").innerText ="";
    } else {
        document.getElementById("cityName").innerText ="";
        document.getElementById("temp").innerText ="";
        document.getElementById("condition").innerText ="";
        document.getElementById("humidity").innerText ="";
        document.getElementById("wind").innerText ="";
        document.getElementById("errorMsg").innerText ="❌city not found. Try again!";
    }

});
async function getForecast(city, unit) {
    alert("forecast function started");
    const apiKey ="0b5a2a16ed22081fc7bae72b696728cc"; 
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=${unit}`;
    const response = await fetch(url);
    const data = await response.json();

    console.log("forecast function called");

    if (data.cod !== "200") {
        document.getElementById("forecast").innerText = "Forecast not available.";
        return;
    }

    // Clear old forecast
    document.getElementById("forecast").innerHTML = "";

    // Group by day (pick one entry per day, e.g. 12:00)
    let daily = {};
    data.list.forEach(item => {
        let date = new Date(item.dt * 1000);
        let day = date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
        if (!daily[day]){
            daily[day] = item;
        }
    });

    // Build forecast cards
    for (let day in daily) {
        let item = daily[day];
        let temp = item.main.temp;
        let condition = item.weather[0].main;
        let icon = item.weather[0].icon;

        // Emoji for condition
        let emoji = "";
        switch (condition.toLowerCase()) {
            case "clear": emoji = "☀️"; break;
            case "clouds": emoji = "☁️"; break;
            case "rain": emoji = "🌧️"; break;
            case "snow": emoji = "❄️"; break;
            case "thunderstorm": emoji = "⛈️"; break;
            default: emoji = "🌍";
        }
        let minTemp = Math.min(...items.map(i => i.main.temp_min));
        let maxTemp = Math.max(...items.map(i => i.main.temp_max));

        // Create card element
        let card = document.createElement("div");
        card.className = "forecast-card";
        card.innerHTML = `
            <h4>${day}</h4>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${condition}">
            <p>${temp}${unit === "metric" ? "°C" : "°F"} ${emoji}</p>
            <p>${condition}</p>
        `;
        document.getElementById("forecast").appendChild(card);
    }
}
