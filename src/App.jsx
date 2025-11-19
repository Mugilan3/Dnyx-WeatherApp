import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "783a31afb5094ec3abb5cbe5c4a5a37d"; // Replace this

  const getWeather = async () => {
    if (!city.trim()) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
      const res = await fetch(url);
      if (!res.ok) {
        alert("City not found!");
        return;
      }
      const data = await res.json();
      setWeather(data);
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

        {/* Input Box */}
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
              🌡 <strong>{weather.main.temp}°C</strong>
            </p>
            <p style={{ margin: "5px 0", fontSize: "16px" }}>
              💧 Humidity: {weather.main.humidity}%
            </p>
            <p style={{ margin: "5px 0", fontSize: "16px" }}>
              🌬 Wind: {weather.wind.speed} m/s
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
