import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {useState} from "react";
import './SearchBox'
export default function SearchBox({updateInfo}){
    let [city, setCity]=useState();
    let [error, setError]=useState(false);
    const  API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="4150f6b0db972139782ac3615b56f54d";
    
    let getweatherInfo=async()=>{
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse=await response.json();
            console.log(jsonResponse);
            let result={
            city:jsonResponse.name,
            temp:jsonResponse.main.temp,
            temp_Min:jsonResponse.main.temp_min,
            temp_Max:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feels_like:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,

           }
          console.log(result);
          return result;

        }catch(err){
            throw err;
        }
        
    }
    let handleChange=(event)=>{
        setCity(event.target.value);
    }
    let handleSubmit=async(event)=>{
        try{
             event.preventDefault();
             console.log(city);
             setCity("");
             let newInfo=await getweatherInfo();
             updateInfo(newInfo);

            }catch(err){
            setError(true);
        }
       
    }
    return(
        <>
        <div className="searchbox">
            
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="city name" variant="outlined" required value={city} onChange={handleChange}/>
                <br></br><br></br>
                <Button variant="contained" type="submit">Search</Button>
                 {error && <p style={{color:"red"}}>NO such place exists!</p>}
            </form>
        </div>
        </>
    )

}