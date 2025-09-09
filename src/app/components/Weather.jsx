"use client";
import { useEffect, useState } from "react";
import EnterWeather from "./EnterWeather";
import LeftElement from "./LeftElement";
import RightElement from "./RightElement";

const Weather = () => {
  const [search, setSearch] = useState("");
  const  [data, setData] =   useState({});
  useEffect(() => {
    console.log(search)
    const result = async () => {
        let res1 =  await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=4d8fb5b93d4af21d66a2948710284366`
        ).then((res) => res.json())
        setData(res1)
    };
    result();
  }, [search]);

  return (
    <div className="flex justify-center items-center  flex-col gap-6  mx-20 h-screen">
         <p>Please enter the city name to get the weather : </p>
      <EnterWeather setSearch={setSearch} />
        {data && Object.keys(data).length >0 &&
          <div className={`flex justify-between ${data ? 'flex': 'hidden'} gap-10`}>
            <LeftElement data={data}/>
            <RightElement data={data}/>
          </div>
        }
    </div>
  );
};

export default Weather;
