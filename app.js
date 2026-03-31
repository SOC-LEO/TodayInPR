document.getElementById("date").innerText =
new Date().toLocaleDateString("en-US", {
weekday:"long",
month:"long",
day:"numeric"
});

// Weather placeholder
async function loadWeather() {
try {

const res = await fetch(
"https://api.open-meteo.com/v1/forecast?latitude=18.4655&longitude=-66.1057&current_weather=true&temperature_unit=fahrenheit"
);

const data = await res.json();

document.getElementById("weather").innerHTML =
`${Math.round(data.current_weather.temperature)}°F • San Juan`;

} catch (err) {
document.getElementById("weather").innerText =
"Weather unavailable";
console.error(err);
}
}

loadWeather();

// Photo placeholder
document.getElementById("photo").src =
"https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

// News placeholder
async function loadNews() {
const res = await fetch(
"https://gnews.io/api/v4/search?q=puerto%20rico&lang=en&max=5&apikey=01f32b230814a91b8ea2c3f68f0b8bf8"
);

const data = await res.json();

const newsList = document.getElementById("news");
newsList.innerHTML = "";

data.articles.forEach(article => {
const li = document.createElement("li");

const a = document.createElement("a");
a.href = article.url;
a.innerText = article.title;
a.target = "_blank";

li.appendChild(a);
newsList.appendChild(li);
});
}

loadNews();

const player = document.getElementById("radioPlayer");
const station = document.getElementById("station");

station.addEventListener("change", function() {
player.src = this.value;
player.play().catch(()=>{});
});

const beaches = [
"https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
"https://images.unsplash.com/photo-1519046904884-53103b34b206",
"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
];

const randomBeach = beaches[Math.floor(Math.random()*beaches.length)];

document.getElementById("photo").src = randomBeach;

const artists = [
"Bad Bunny",
"Rauw Alejandro",
"Myke Towers",
"Anuel AA",
"Ozuna",
"Young Miko"
];

artists.forEach(a=>{
let li = document.createElement("li");
li.innerText = a;
document.getElementById("music").appendChild(li);
});

// Recipe placeholder
async function loadRecipe() {
try {

const res = await fetch(
"https://www.themealdb.com/api/json/v1/1/random.php"
);

const data = await res.json();
const meal = data.meals[0];

document.getElementById("recipe").innerHTML = `
<b>${meal.strMeal}</b><br>
<img src="${meal.strMealThumb}" class="recipe-img">
`;

} catch (err) {
document.getElementById("recipe").innerText =
"Recipe unavailable";
console.error(err);
}
}

loadRecipe();