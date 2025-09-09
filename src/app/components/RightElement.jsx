import React from 'react'

const RightElement = ({data}) => {
    const {weather, timezone} = data
    const date = timezone ? new Date() : null;
    const options = {
        weekday: "long",  
        day: "numeric",   
        hour: "numeric",   
        minute: "2-digit",
        hour12: true       
      };
    console.log(weather)

  return (
    <div className='flex justify-center flex-col'>
    <h2 className='leading-loose text-2xl font-bold'>Weather</h2>
    <p>
       {weather && weather.length > 0 && weather[0]?.description}
       </p>
       <p>
       {date?.toLocaleString(undefined, options)}
    </p>
    </div>
  )
}

export default RightElement