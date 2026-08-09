import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import SunnyIcon from "@mui/icons-material/Sunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";
export default function InfoBox({ info }) {
  let INIT_URL =
    "https://wallpaperbat.com/img/198562-landscapes-landscape-nature-sky-storm-outdoors-weather-cloudy.jpg";
  const HOT_URL =
    "https://thethaiger.com/wp-content/uploads/2020/04/palm_trees_hot_sun.jpg.1440x960_q100_crop-scale_upscale.jpg";
  const COLD_URL = "https://wallpaperaccess.com/full/2943299.jpg";
  const RAINI_URL =
    "https://tse2.mm.bing.net/th/id/OIP.5fI8VxCcsJoQ2QL5stbS-gHaEJ?pid=Api&P=0&h=180";
  return (
    <div className="InfoBox">
      <Card sx={{ maxWidth: 345}}>
        <CardMedia
          sx={{ height: 140 }}
          image={
            info.humidity > 80 ? RAINI_URL : info.temp > 15 ? HOT_URL : COLD_URL
          }
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
            {info.humidity > 80 ? (
              <ThunderstormIcon />
            ) : info.temp > 15 ? (
              <SunnyIcon />
            ) : (
              <AcUnitIcon />
            )}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
            component={"span"}
          >
            <p> temperature={info.temp}&deg;C</p>
            <p>maxTemp={info.temp_Max}&deg;C</p>
            <p>minTemp={info.temp_Min}&deg;C</p>
            <p>Humidity={info.humidity}</p>
            <p>Todays weather is {info.weather}</p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
