document.getElementById("checkWeather").addEventListener("click", async () => {
  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = "⚠️ Please enter a city!";
    return;
  }

  const apiKey = "4d8a0195f9552d4d482fe869160d1480"; // ✅ Your API Key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log("API Response:", data);

    if (data.cod === 200) {
      resultDiv.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡 Temp: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
      `;
    } else {
      resultDiv.innerHTML = `❌ ${data.message}`;
    }
  } catch (error) {
    console.error("Error:", error);
    resultDiv.innerHTML = "⚠️ Something went wrong!";
  }
});
