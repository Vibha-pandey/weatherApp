

  
async function getForecast() {
  const city = document.getElementById("cityInput").value;
   const apiKey = "adaac248947c3c56091b0bd74f773ccc"; 
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== "200") {
      document.getElementById("forecast").innerHTML = "City not found!";
      return;
    }

    const forecastContainer = document.getElementById("forecast");
    forecastContainer.innerHTML = "";

    const dailyData = {};

    // 3-hourly data ko group kar rahe hain date ke basis par
    data.list.forEach(entry => {
      const date = entry.dt_txt.split(" ")[0];
      if (!dailyData[date]) dailyData[date] = [];
      dailyData[date].push(entry);
    });

    // Har date ka ek card bana rahe hain (sirf 5 din tak)
    const dates = Object.keys(dailyData).slice(0, 5);

    dates.forEach(date => {
      const dayEntries = dailyData[date];
      const temps = dayEntries.map(e => e.main.temp);
      const avgTemp = (temps.reduce((a, b) => a + b) / temps.length).toFixed(1);

      const weatherMain = dayEntries[0].weather[0].main;
      const humidity = dayEntries[0].main.humidity;
      const wind = dayEntries[0].wind.speed;

      const card = `
        <div class="forecast-day">
          <h3>${date}</h3>
          <p>Avg Temp: ${avgTemp}°C</p>
          <p>Weather: ${weatherMain}</p>
          <p>Humidity: ${humidity}%</p>
          <p>Wind Speed: ${wind} m/s</p>
        </div>
      `;
      forecastContainer.innerHTML += card;
    });

  } catch (error) {
    document.getElementById("forecast").innerHTML = "Error fetching data.";
  }
}
