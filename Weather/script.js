// https://geocoding-api.open-meteo.com/v1/search?name=bharuch&count=5&language=en&format=json  



// const apiUrl = "https://geocoding-api.open-meteo.com/v1/search?name=surat&count=5&language=en&format=json";
const apiKey ="e5c46f2a67b26149a769d9fe446c9b52"
const apiUrl ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input")
const searchBtn = document.querySelector(".search button img")
const weatherIcon = document.querySelector(".weather-icon")



async function checkWeather(city) {
    const response = await fetch(apiUrl + city +`&appid=${apiKey}`);
    let data = await response.json();
     
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML =data.main.humidity + "%";
    document.querySelector(".wind").innerHTML =data.wind.speed +" km/h";
     document.querySelector(".weather").style.display="initial"

       console.log(data)

    // if(data.weather[0].main =="Clouds"){
    //   weatherIcon.src = "cloud-.jpg";
    // }else if(data.weather[0].main =="clear"){
    //   weatherIcon.src = "clouds-sun.png";
    // }else if(data.weather[0].main =="rain"){
    //   weatherIcon.src = "cloud-with-rain.webp";
    // }else if(data.weather[0].main =="clear"){
    //   weatherIcon.src = "sun.jpg";
    // }else if(data.weather[0].main =="mist"){
    //   weatherIcon.src = "snow-clouds.webp";
    // }

    if (data.weather[0].main === "Clouds") {
  weatherIcon.src = "cloud.jpg";
} else if (data.weather[0].main === "Clear") {
  weatherIcon.src = "sun.jpg";
} else if (data.weather[0].main === "Rain") {
  weatherIcon.src = "cloud-with-rain.webp";
} else if (data.weather[0].main === "Snow") {
  weatherIcon.src = "snow.webp";
} else {
  weatherIcon.src = "clouds-sun.png";
}

    document.querySelector(".weather").style.display = "block";
  }
  searchBtn.addEventListener("click",()=>{
    // console.log(searchBox.value)
    checkWeather(searchBox.value);
  })

  // checkWeather(surat);