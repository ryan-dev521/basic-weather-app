// import { useState, useEffect } from 'react'
// import './App.css'

// function App() {
//   const [forcast, setForcast] = useState([])
//   const [filteredForcast, setFilteredForcast] = useState([])
//   const [backgroundStyle, setBackgroundStyle] = useState("bg-gradient-to-br from-sky-400 via-sky-300 to-yellow-200")
//   const [textColorClass, setTextColorClass] = useState("text-gray-900 drop-shadow-md")

//   useEffect(() => {
//     const init = async () => {
//       const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min,rain_sum,sunrise,sunset,wind_speed_10m_max&hourly=temperature_2m&current=temperature_2m,rain`)
//       const data = await res.json()
//       console.log(data)

//       const dailyData = data.daily.time.map((date, i) => ({
//         date,
//         weather_code: data.daily.weather_code[i],
//         temp_max: data.daily.temperature_2m_max[i],
//         temp_min: data.daily.temperature_2m_min[i],
//         rain_sum: data.daily.rain_sum[i],
//         sunrise: data.daily.sunrise[i],
//         sunset: data.daily.sunset[i],
//         wind_speed_max: data.daily.wind_speed_10m_max[i],
//       }));

//       setForcast(dailyData)
//       setFilteredForcast(dailyData)
//       console.log(filteredForcast)
//     }

//     const updateBackground = async () => {
//       const d = new Date()
//       let hour = d.getHours();
//       console.log(hour)

//       if (hour >=7 && hour < 17)
//         setBackgroundStyle("bg-gradient-to-br from-sky-400 via-sky-300 to-yellow-200")
//       else if (hour >= 17 && hour < 20)
//         setBackgroundStyle("bg-gradient-to-br from-orange-400 via-pink-400 to-purple-700")
//       else
//         setBackgroundStyle("bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-950")
//     }

//     const updateTextColor = async () =>{
//       let color;
//       const d = new Date()
//       let hour = d.getHours()
//       if (hour >= 7 && hour < 17) {
//         color = 'text-gray-900 drop-shadow-md';
//       } else if (hour >= 17 && hour < 20) {
//         color = 'text-yellow-100 drop-shadow-lg';
//       } else {
//         color = 'text-white drop-shadow-lg';
//       }
//       setTextColorClass(color);
//     }


//     /* ${backgroundStyle} ${textColorClass}*/ 
//     init()
//     updateBackground()
//     updateTextColor()
  
//   }, [])



//   return (
//     <div className={`${backgroundStyle} ${textColorClass} min-h-screen flex flex-col justify-center items-center`}> 
//       <h1 className="text-2xl m-2">Forcast</h1>
//         <div className="grid place-items-center grid-cols-5 m-2">
//           <div className="font-bold">date</div>
//           <div className="font-bold">weather</div>
//           <div className="font-bold">low</div>
//           <div className="font-bold">high</div>
//           <div className="font-bold">rainfall</div>
        
//         {filteredForcast.map((item, key) => (
//           <>
//             <div>{item.date} </div>
//             <div>{item.weather_code} </div>
//             <div>{item.temp_min} </div>
//             <div>{item.temp_max} </div>
//             <div>{item.rain_sum} </div>
//           </>
//         ))}
//       </div>

//     </div>
//   )
// }

// export default App

import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [forecast, setForecast] = useState([])
  const [filteredForecast, setFilteredForecast] = useState([])
  const [backgroundStyle, setBackgroundStyle] = useState("bg-gradient-to-br from-sky-400 via-sky-300 to-yellow-200")
  const [textColorClass, setTextColorClass] = useState("text-gray-900 drop-shadow-md")
  const [filteredCities, setFilteredCities] = useState([])

  const usCities = [
    { name: "New York", state: "NY", lat: 40.7128, lon: -74.0060 },
    { name: "Los Angeles", state: "CA", lat: 34.0522, lon: -118.2437 },
    { name: "Chicago", state: "IL", lat: 41.8781, lon: -87.6298 },
    { name: "Houston", state: "TX", lat: 29.7604, lon: -95.3698 },
    { name: "Phoenix", state: "AZ", lat: 33.4484, lon: -112.0740 },
    { name: "Philadelphia", state: "PA", lat: 39.9526, lon: -75.1652 },
    { name: "San Antonio", state: "TX", lat: 29.4241, lon: -98.4936 },
    { name: "San Diego", state: "CA", lat: 32.7157, lon: -117.1611 },
    { name: "Dallas", state: "TX", lat: 32.7767, lon: -96.7970 },
    { name: "San Jose", state: "CA", lat: 37.3382, lon: -121.8863 },

    { name: "Austin", state: "TX", lat: 30.2672, lon: -97.7431 },
    { name: "Jacksonville", state: "FL", lat: 30.3322, lon: -81.6557 },
    { name: "Fort Worth", state: "TX", lat: 32.7555, lon: -97.3308 },
    { name: "Columbus", state: "OH", lat: 39.9612, lon: -82.9988 },
    { name: "Charlotte", state: "NC", lat: 35.2271, lon: -80.8431 },
    { name: "Indianapolis", state: "IN", lat: 39.7684, lon: -86.1581 },
    { name: "San Francisco", state: "CA", lat: 37.7749, lon: -122.4194 },
    { name: "Seattle", state: "WA", lat: 47.6062, lon: -122.3321 },
    { name: "Denver", state: "CO", lat: 39.7392, lon: -104.9903 },
    { name: "Washington", state: "DC", lat: 38.9072, lon: -77.0369 },

    { name: "Boston", state: "MA", lat: 42.3601, lon: -71.0589 },
    { name: "El Paso", state: "TX", lat: 31.7619, lon: -106.4850 },
    { name: "Nashville", state: "TN", lat: 36.1627, lon: -86.7816 },
    { name: "Detroit", state: "MI", lat: 42.3314, lon: -83.0458 },
    { name: "Oklahoma City", state: "OK", lat: 35.4676, lon: -97.5164 }
  ];

   const [selectedCity, setSelectedCity] = useState(usCities.find(item => item.name === "New York"))

   
  const changeCity = async (city) => {
    setSelectedCity(city)

      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,rain_sum,sunrise,sunset,wind_speed_10m_max&hourly=temperature_2m&current=temperature_2m,rain`)
      const data = await res.json()
      console.log(data)

      const dailyData = data.daily.time.map((date, i) => ({
        date,
        weather_code: data.daily.weather_code[i],
        temp_max: data.daily.temperature_2m_max[i],
        temp_min: data.daily.temperature_2m_min[i],
        rain_sum: data.daily.rain_sum[i],
        sunrise: data.daily.sunrise[i],
        sunset: data.daily.sunset[i],
        wind_speed_max: data.daily.wind_speed_10m_max[i],
      }));

      setForecast(dailyData)
      setFilteredForecast(dailyData)
      console.log(filteredForecast)
  }

  useEffect(() => {
    const init = async () => {
      changeCity(selectedCity)
      
    }

    const updateBackground = async () => {
      const d = new Date()
      let hour = d.getHours();
      console.log(hour)

      if (hour >=7 && hour < 17)
        setBackgroundStyle("bg-gradient-to-br from-sky-400 via-sky-300 to-yellow-200")
      else if (hour >= 17 && hour < 20)
        setBackgroundStyle("bg-gradient-to-br from-orange-400 via-pink-400 to-purple-700")
      else
        setBackgroundStyle("bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-950")
    }

    const updateTextColor = async () =>{
      let color;
      const d = new Date()
      let hour = d.getHours()
      if (hour >= 7 && hour < 17) {
        color = 'text-gray-900 drop-shadow-md';
      } else if (hour >= 17 && hour < 20) {
        color = 'text-yellow-100 drop-shadow-lg';
      } else {
        color = 'text-white drop-shadow-lg';
      }
      setTextColorClass(color);
    }


    /* ${backgroundStyle} ${textColorClass}*/ 
    init()
    updateBackground()
    updateTextColor()
  
  }, [])

  const filterCities = (e) => {
    if (e == "") {
      setFilteredCities([])
      return;
    }
    let filt = usCities.filter((item) => item.name.toLowerCase().includes(e.toLowerCase()))
    filt = filt.slice(0, 3)
    setFilteredCities(filt)
    console.log(filt)
  }





  return (
    <div className={`${backgroundStyle} ${textColorClass} min-h-screen flex flex-col justify-center items-center p-4 transition-all duration-1000 ease-in-out`}> 
      {/* Main Container */}
      <div className="w-full max-w-4xl">
        <div className="flex flex-col w-64 m-16 items-center justify-center px-3 mx-auto block">
          <input type="text" onChange={(e) => filterCities(e.target.value)} className="bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 text-gray-800 h-10 w-full rounded-lg px-3 mx-auto block"></input>
          <div className="mx-auto text-center text-2xl bg-gray-800 text-gray-100 w-full rounded-md">
            {filteredCities.map((item, id) => (
              <div className="hover:bg-blue-700 hover:cursor-pointer" onClick={() => changeCity(item)}>{item.name}</div>
            ))}
          </div>
        </div>
         
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 drop-shadow-lg">
            🌤️ Weather Forecast
          </h1>
          <p className="text-lg opacity-90 drop-shadow">
            {selectedCity.name}
          </p>
        </header>

        {/* Forecast Card */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl shadow-2xl border border-white/30 overflow-hidden">
          
          {/* Table Header */}
          <div className="grid grid-cols-5 gap-4 p-4 bg-black/10 border-b border-white/20">
            <div className="font-bold text-center text-sm uppercase tracking-wider">Date</div>
            <div className="font-bold text-center text-sm uppercase tracking-wider">Weather</div>
            <div className="font-bold text-center text-sm uppercase tracking-wider">Low</div>
            <div className="font-bold text-center text-sm uppercase tracking-wider">High</div>
            <div className="font-bold text-center text-sm uppercase tracking-wider">Rainfall</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-white/10">
            {filteredForecast.map((item, key) => (
              <div 
                key={key}
                className="grid grid-cols-5 gap-4 p-4 hover:bg-white/10 transition-colors duration-200"
              >
                <div className="text-center text-sm font-medium">
                  {new Date(item.date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
                <div className="text-center text-sm">
                  <span className="inline-block px-2 py-1 rounded-full bg-white/20 text-xs font-semibold">
                    {item.weather_code}
                  </span>
                </div>
                <div className="text-center text-sm font-semibold">
                  {item.temp_min}°C
                </div>
                <div className="text-center text-sm font-semibold">
                  {item.temp_max}°C
                </div>
                <div className="text-center text-sm">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                    item.rain_sum > 0 
                      ? 'bg-blue-500/50 text-white' 
                      : 'bg-green-500/50 text-white'
                  }`}>
                    {item.rain_sum}mm
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredForecast.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-lg">Loading forecast data...</p>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <footer className="mt-6 text-center text-sm opacity-75">
          {/* <p>📍 Latitude: 52.52 | Longitude: 13.41</p> */}
          <p className="mt-1">Data provided by Open-Meteo API</p>
        </footer>

      </div>
    </div>
  )
}

export default App
