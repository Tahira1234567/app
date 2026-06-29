async function getWeather(){

const city=document.getElementById("city").value.trim();

if(city===""){
alert("Enter a city name");
return;
}

try{

const geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
const geoData=await geo.json();

if(!geoData.results){
alert("City not found");
return;
}

const place=geoData.results[0];

const lat=place.latitude;
const lon=place.longitude;

const weather=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m`);

const data=await weather.json();

document.getElementById("location").innerHTML=
`${place.name}, ${place.country}`;

document.getElementById("temp").innerHTML=
data.current.temperature_2m+"°C";

document.getElementById("wind").innerHTML=
data.current.wind_speed_10m;

let code=data.current.weather_code;
let text="Clear";
let icon="☀️";

if(code>=1&&code<=3){
text="Cloudy";
icon="☁️";
}
else if(code>=45&&code<=48){
text="Fog";
icon="🌫️";
}
else if(code>=51&&code<=67){
text="Rain";
icon="🌧️";
}
else if(code>=71&&code<=77){
text="Snow";
icon="❄️";
}
else if(code>=95){
text="Thunderstorm";
icon="⛈️";
}

document.getElementById("weather").innerHTML=text;
document.getElementById("icon").innerHTML=icon;

}catch(e){
alert("Unable to fetch weather.");
}

}if (code >= 45 && code <= 48) {
    text = "Mist";
    icon = "🌫️";
}