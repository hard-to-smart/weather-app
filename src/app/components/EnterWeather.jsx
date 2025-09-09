"use client"

import { useEffect, useState } from "react"

const EnterWeather = ({setSearch}) => {
    const [value, setValue] = useState('')
    const handleChange = (e) => {
        setValue(e.target.value)
    }
    const handleSearch = () => {
        if(value === '') return;
        setSearch(value)
    }
  return (
    <div className="flex flex-row gap-4 ">
    <input type='text' placeholder='Enter city name' value={value} onChange={(e)=>handleChange(e)}
    className="p-4 outline-none rounded-4xl border-2 border-gray-500 "/>
    <button type="submit" onClick={handleSearch} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded-4xl"> Search</button>
    </div>
  )
}

export default EnterWeather