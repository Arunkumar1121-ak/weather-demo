import { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");
  const [humidity, setHumidity] = useState("");
  const [wind, setWind] = useState("");
  const [desc, setDesc] = useState("");
  const [icon, setIcon] = useState("");
  const [sunrise, setSunrise] = useState("");
  const [sunset, setSunset] = useState("");
  const [tempmin, setTempmin] = useState("");
  const [tempmax, setTempmax] = useState("");
  const [clouds, setClouds] = useState("");
  const [pressure, setPressure] = useState("");
  const [name, setName] = useState("");

  const [showReport, setShowReport] = useState(false);

  function handleCity(e) {
    setCity(e.target.value);
  }

  // Convert UNIX to HH:MM
  function formatTime(unix, timezone) {
    const date = new Date((unix + timezone) * 1000);
    return date.toUTCString().match(/\d{2}:\d{2}/)[0];
  }

  async function getWeather() {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=63add8492ffe0b8845916c0ea51d07e4&units=metric`
      );

      setWeather(res.data.weather[0].main);
      setTemp(res.data.main.temp);
      setDesc(res.data.weather[0].description);
      setHumidity(res.data.main.humidity);
      setWind(res.data.wind.speed);
      setIcon(res.data.weather[0].icon);

      // Format sunrise & sunset
      const timezone = res.data.timezone;
      setSunrise(formatTime(res.data.sys.sunrise, timezone));
      setSunset(formatTime(res.data.sys.sunset, timezone));

      setClouds(res.data.clouds.all);
      setPressure(res.data.main.pressure);
      setTempmin(res.data.main.temp_min);
      setTempmax(res.data.main.temp_max);
      setName(res.data.name);

      setShowReport(true);
    } catch (err) {
      alert("City not found ❌");
      setShowReport(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
      {/* 🔹 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/w3.mp4" type="video/mp4" />
      </video>

      {/* 🔹 Heading */}
      <div className="flex flex-col m-4 gap-4 text-center text-white drop-shadow-lg">
        <h1 className="text-4xl font-bold">Weather Report</h1>
        <p className="font-semibold text-xl">
          Get the latest weather details for your city 🌍
        </p>
      </div>

      {/* 🔹 Input */}
      <div className="text-center w-full max-w-md">
        <input
          onChange={handleCity}
          type="text"
          placeholder="Type city name"
          className="p-2 bg-white bg-opacity-40 focus:outline-none rounded-2xl backdrop-blur-md w-full text-black"
        />
        <button
          onClick={getWeather}
          className="px-3 py-2 rounded-lg m-2 border bg-white bg-opacity-70 hover:bg-opacity-90 transition"
        >
          Get Report
        </button>
      </div>

      {/* 🔹 Weather Cards */}
      {showReport && (
        <div className="flex flex-wrap gap-6 justify-center mt-8">

          {/* 🌅 First Box */}
          <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-xl p-8 shadow-lg w-80 text-center">
            <div className="text-6xl mb-4">🌅</div>
            <p className="text-lg font-bold mb-2">Sunrise: {sunrise} ⏰</p>
            <p className="text-lg font-bold mb-2">Sunset: {sunset} 🌇</p>
            <p className="text-xl font-semibold mb-2">Min Temp ❄️ {tempmin}°C</p>
            <p className="text-xl font-semibold mb-2">Max Temp 🔥 {tempmax}°C</p>
          </div>

          {/* 🌍 Second Box */}
          <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-xl p-8 shadow-lg w-80 text-center">
            <h1 className="text-2xl font-bold mb-2">{name}</h1>
            <div className="text-6xl mb-4">
              <img
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt="weather icon"
                className="mx-auto"
              />
            </div>
            <p className="text-lg font-bold mb-2">
              Condition: {weather} {desc.includes("rain") ? "🌧️" : "☀️"}
            </p>
            <p className="text-xl font-semibold mb-2">Temp: 🌡️ {temp}°C</p>
            <p className="text-md italic">"{desc}"</p>
          </div>

          {/* ☁️ Third Box */}
          <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-xl p-8 shadow-lg w-80 text-center">
            <div className="text-6xl mb-4">☁️</div>
            <p className="text-lg font-bold mb-2">Clouds: {clouds}% ☁️</p>
            <p className="text-xl font-semibold mb-2">Pressure: {pressure} hPa</p>
            <div className="flex justify-between text-sm mt-4">
              <div>
                <p>💧 Humidity</p>
                <p>{humidity}%</p>
              </div>
              <div>
                <p>🌪️ Wind</p>
                <p>{wind} m/s</p>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Weather;
