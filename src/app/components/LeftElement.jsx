import React, { useState } from 'react'
// {
//     "coord": {
//         "lon": 77.2167,
//         "lat": 28.6667
//     },
//     "weather": [
//         {
//             "id": 802,
//             "main": "Clouds",
//             "description": "scattered clouds",
//             "icon": "03d"
//         }
//     ],
//     "base": "stations",
//     "main": {
//         "temp": 309.13,
//         "feels_like": 311.91,
//         "temp_min": 309.13,
//         "temp_max": 309.13,
//         "pressure": 1005,
//         "humidity": 39,
//         "sea_level": 1005,
//         "grnd_level": 980
//     },
//     "visibility": 10000,
//     "wind": {
//         "speed": 4.13,
//         "deg": 305,
//         "gust": 4.38
//     },
//     "clouds": {
//         "all": 39
//     },
//     "dt": 1757409096,
//     "sys": {
//         "country": "IN",
//         "sunrise": 1757377992,
//         "sunset": 1757423053
//     },
//     "timezone": 19800,
//     "id": 1273294,
//     "name": "Delhi",
//     "cod": 200
// }
const LeftElement = ({data}) => {
    const { main, wind, weather } = data
    const [toFahrenheit, setToFahrenheit] = useState(false);
    const tempInCelsius = Number(main?.temp - 273.15).toFixed(2);
    const tempInFahrenheit = Number((tempInCelsius * 9/5) + 32).toFixed(2);
    const iconUrl = weather?.[0]?.icon
    ? `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`
    : null;

  return (
   data && <div className='flex flex-row justify-evenly gap-6'>
          
        <div className='flex flex-row gap-2'>
        {iconUrl && <img src={iconUrl} alt={weather[0]?.description} className='contrast-75'/>}
        <h1 className='text-4xl'>{toFahrenheit ?  tempInFahrenheit : tempInCelsius}</h1>
        <div className='text-2xl '>
        <button className='text-xl' onClick={()=>setToFahrenheit(false)}>C</button> | 
        <button className='text-xl' onClick={()=>setToFahrenheit(true)}> F</button>
        </div>
        </div>
        <ul className='text-sm'>
        <li>
            Humidity: {main?.humidity} </li>
         <li>   Wind : {wind?.speed}
        </li>
        </ul>
    </div>

  )
}

export default LeftElement