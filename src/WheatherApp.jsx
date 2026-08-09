import SearchBox from "./SearchBox.jsx";
import InfoBox from "./InfoBox.jsx";
import { useState } from "react";
export default function WheatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "delhi",
    feels_like: 24.84,
    temp: 25.05,
    temp_Min: 25.05,
    temp_Max: 25,
    humidity: 48,
    pressure: 1018,
    sea_level: 1018,
    // weather:"haze",
  });
  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h2>weather app by manmohan</h2>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
