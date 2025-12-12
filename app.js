const search = document.getElementById("search");
const weather_info = document.querySelector(".weather-info");
const customAlert = document.querySelector(".alert-box");
const okBtn = document.querySelector(".ok-btn");
const body = document.body;

console.log(weather_info);

search.addEventListener("click", (e) => {
  e.preventDefault();

  weather_info.innerHTML = "";
  const city = document.querySelector(".search-city input").value;
  const ApiKey = "9c9502e93b9f3fbf2b6eb5221633fa70";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ApiKey}&units=metric `;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);

      if (!city == "") {
        AddWeather(data);
      } else {
        // alert('hh')
        customAlert.style.display = "block";
        okBtn.addEventListener("click", (e) => {
          customAlert.style.display = "none";

          // location.reload();
        });
      }
    });
});

function AddWeather(data) {
  const box = document.createElement("div");
  box.className = "box";

  const innerBox = document.createElement("div");
  innerBox.className = "innerbox";

  const content = document.createElement("span");

  const h3 = document.createElement("h3");
  h3.innerText = "Weather";
  const p = document.createElement("p");
  p.innerText = "what is Weather today ?";

  content.appendChild(h3);
  content.appendChild(p);

  const icon = document.createElement("i");

  icon.className = "fa-solid fa-cloud";

  innerBox.appendChild(icon);
  innerBox.appendChild(content);

  box.appendChild(innerBox);

  //

  const todaWeather = document.createElement("div");

  todaWeather.className = "T-Weather";

  const T_text = document.createElement("span");

  const h2 = document.createElement("h4");

  h2.innerText = data.name;

  const WeatherDegree = document.createElement("h2");

  WeatherDegree.innerHTML = ` ${Math.floor(data.main.temp)} <sup>0</sup> C`;

  T_text.appendChild(h2);
  T_text.appendChild(WeatherDegree);

  todaWeather.appendChild(T_text);

  box.appendChild(todaWeather);

  // btns

  const btns = document.createElement("div");

  btns.className = "btns";

  const presseure_btn = document.createElement("button");

  presseure_btn.className = "presseure_btn";

  const presureText = document.createTextNode(
    `Pressure  ${data.main.pressure}Mb`
  );

  const visibilty_btn = document.createElement("button");
  visibilty_btn.className = "visibility-btn";

  const visibilityText = document.createTextNode(
    `Visibility ${data.visibility}`
  );

  const HumadityBtn = document.createElement("button");

  HumadityBtn.className = "humadity-btn";

  const humadityText = document.createTextNode(
    `Humadity ${data.main.humidity}%`
  );

  HumadityBtn.appendChild(humadityText);

  presseure_btn.appendChild(presureText);
  visibilty_btn.append(visibilityText);
  HumadityBtn.append(humadityText);

  btns.appendChild(presseure_btn);
  btns.appendChild(visibilty_btn);
  btns.appendChild(HumadityBtn);

  box.appendChild(btns);

  weather_info.appendChild(box);
  console.log(weather_info);
}



const themeToggle = document.querySelector(".fa-moon");


themeToggle.addEventListener("click", () => {
  
  body.classList.toggle("dark-theme");
  body.style.color = body.classList.contains("dark-theme") ? "#fff" : "#333";
  themeToggle.className =`${body.classList.contains("dark-theme") ? "fa-solid fa-sun" : "fa-solid fa-moon"}`;
});