import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]); // next 3 days
  const [tempUnit, setTempUnit] = useState("C"); // C or F

  const API_KEY = "783a31afb5094ec3abb5cbe5c4a5a37d";

  const convertTemp = (celsius) => {
    return tempUnit === "C" ? celsius : (celsius * 9) / 5 + 32;
  };

  const getWeather = async () => {
    if (!city.trim()) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

    try {
      const res = await fetch(url);
      if (!res.ok) {
        alert("City not found!");
        return;
      }

      const data = await res.json();
      setWeather(data);

      // 3-day forecast
      const fRes = await fetch(forecastUrl);
      const fData = await fRes.json();

      // Extract 1 forecast per day (24h interval → every 8 items)
      const next3Days = fData.list.filter((_, i) => i % 8 === 0).slice(1, 4);
      setForecast(next3Days);

    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #89f7fe, #66a6ff)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "30px",
          borderRadius: "20px",
          textAlign: "center",
          background: "rgba(255, 255, 255, 0.25)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#fff" }}>Weather App</h1>

        <div style={{ display: "flex", marginBottom: "20px" }}>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              fontSize: "16px",
            }}
          />
          <button
            onClick={getWeather}
            style={{
              marginLeft: "10px",
              padding: "12px 20px",
              borderRadius: "10px",
              border: "none",
              background: "#1e40af",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            Search
          </button>
        </div>

        {/* Unit Toggle */}
        <button
          onClick={() => setTempUnit(tempUnit === "C" ? "F" : "C")}
          style={{
            marginBottom: "20px",
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            background: "#0f172a",
            color: "white",
            cursor: "pointer",
          }}
        >
          Switch to {tempUnit === "C" ? "Fahrenheit" : "Celsius"}
        </button>

        {/* Weather Card */}
        {weather && (
          <div
            style={{
              marginTop: "10px",
              padding: "20px",
              borderRadius: "15px",
              background: "rgba(255,255,255,0.3)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
              color: "#000",
            }}
          >
            <h2 style={{ marginBottom: "10px" }}>{weather.name}</h2>

            <p style={{ margin: "5px 0", fontSize: "18px" }}>
              🌡 <strong>{convertTemp(weather.main.temp).toFixed(1)}°{tempUnit}</strong>
            </p>
            <p style={{ margin: "5px 0", fontSize: "16px" }}>
              💧 Humidity: {weather.main.humidity}%
            </p>
            <p style={{ margin: "5px 0", fontSize: "16px" }}>
              🌬 Wind: {weather.wind.speed} m/s
            </p>
          </div>
        )}

        {/* Next 3 Days Forecast */}
        {forecast.length > 0 && (
          <div style={{ marginTop: "25px", color: "#000" }}>
            <h3 style={{ marginBottom: "10px", color: "#fff" }}>
              Next 3 Days Forecast
            </h3>

            {forecast.map((day, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "10px",
                  padding: "15px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.3)",
                  backdropFilter: "blur(8px)",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                }}
              >
                <p><strong>{new Date(day.dt_txt).toDateString()}</strong></p>
                <p>
                  🌡 {convertTemp(day.main.temp).toFixed(1)}°{tempUnit}
                </p>
                <p>💧 Humidity: {day.main.humidity}%</p>
                <p>🌬 Wind: {day.wind.speed} m/s</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
