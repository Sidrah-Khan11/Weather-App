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
    let url = "https://api.openweathermap.org/data/2.5/weather?q=" + city  + "&appid="+ apiKey + "&units=metric"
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
    document.getElementById("error-message").innerText = ""
    document.getElementById("city-name").innerText = data.name
    document.getElementById("temperature").innerText = "Temperatue: " + data.main.temp + "C"  
    document.getElementById("description").innerText = "Weather: "+ data.weather[0].description
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%"

}