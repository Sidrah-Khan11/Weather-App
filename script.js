const apiKey = "494bab283d6a08a297c0514417138fec"
document.getElementById("search-btn").onclick = function(){
    let city = document.getElementById("city-input").value

    if (city === ""){
        document.getElementById("error-message").innerText = "Please enter a city name"
        return
    }
    getWeather(city)
}
function getWeather(city){
    let url = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + apiKey + "&units=metric"
    fetch(url)
    .then(function(response){
        return response.json()
    })
    .then(function(data){
        if(data.cod === "404"){
            document.getElementById("error-message").innerText = "City not found!"
            document.getElementById("weather-result").style.display = "none"

        }else{
            showWeather(data)
        }
    })
}
function showWeather(data){
    document.getElementById("weather-result").style.display = "block"  // add this
    document.getElementById("error-message").innerText = ""
    document.getElementById("city-name").innerText = data.name
    document.getElementById("temperature").innerText = data.main.temp + "°C"
    document.getElementById("description").innerText = getEmoji(data.weather[0].description.toLowerCase()) + " " + data.weather[0].description
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%"
}

function getEmoji(description) {
    if (description.includes("clear")) return "☀️"
    if (description.includes("cloud")) return "☁️"
    if (description.includes("rain")) return "🌧️"
    if (description.includes("thunder")) return "⛈️"
    if (description.includes("snow")) return "❄️"
    if (description.includes("mist") || description.includes("fog")) return "🌫️"
    return "🌡️"
}