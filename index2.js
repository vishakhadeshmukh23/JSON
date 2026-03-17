async function getWeather() {
  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerText = "❌ Please enter a city name!";
    return;
  }

  try {
    const apiKey = "abcd1234efgh5678"; // OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    resultDiv.innerHTML = `
      🌍 City: ${data.name}<br>
      🌡️ Temperature: ${data.main.temp} °C<br>
      ☁️ Weather: ${data.weather[0].description}
    `;
  } catch (error) {
    resultDiv.innerText = "⚠️ Error: " + error.message;
  }
}
