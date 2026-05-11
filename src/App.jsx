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
    { name: "Oklahoma City", state: "OK", lat: 35.4676, lon: -97.5164 },
    { name: "Portland", state: "OR", lat: 45.5152, lon: -122.6784 },
    { name: "Las Vegas", state: "NV", lat: 36.1699, lon: -115.1398 },
    { name: "Memphis", state: "TN", lat: 35.1495, lon: -90.0490 },
    { name: "Louisville", state: "KY", lat: 38.2527, lon: -85.7585 },
    { name: "Baltimore", state: "MD", lat: 39.2904, lon: -76.6122 },
    { name: "Milwaukee", state: "WI", lat: 43.0389, lon: -87.9065 },
    { name: "Albuquerque", state: "NM", lat: 35.0844, lon: -106.6504 },
    { name: "Tucson", state: "AZ", lat: 32.2226, lon: -110.9747 },
    { name: "Fresno", state: "CA", lat: 36.7378, lon: -119.7871 },
    { name: "Sacramento", state: "CA", lat: 38.5816, lon: -121.4944 },
    { name: "Kansas City", state: "MO", lat: 39.0997, lon: -94.5786 },
    { name: "Mesa", state: "AZ", lat: 33.4152, lon: -111.8315 },
    { name: "Atlanta", state: "GA", lat: 33.7490, lon: -84.3880 },
    { name: "Omaha", state: "NE", lat: 41.2565, lon: -95.9345 },
    { name: "Colorado Springs", state: "CO", lat: 38.8339, lon: -104.8214 },
    { name: "Raleigh", state: "NC", lat: 35.7796, lon: -78.6382 },
    { name: "Miami", state: "FL", lat: 25.7617, lon: -80.1918 },
    { name: "Long Beach", state: "CA", lat: 33.7701, lon: -118.1937 },
    { name: "Virginia Beach", state: "VA", lat: 36.8529, lon: -75.9780 },
    { name: "Oakland", state: "CA", lat: 37.8044, lon: -122.2712 },
    { name: "Minneapolis", state: "MN", lat: 44.9778, lon: -93.2650 },
    { name: "Tulsa", state: "OK", lat: 36.1540, lon: -95.9928 },
    { name: "Arlington", state: "TX", lat: 32.7357, lon: -97.1081 },
    { name: "New Orleans", state: "LA", lat: 29.9511, lon: -90.0715 },
    { name: "Wichita", state: "KS", lat: 37.6872, lon: -97.3301 },
    { name: "Cleveland", state: "OH", lat: 41.4993, lon: -81.6944 },
    { name: "Tampa", state: "FL", lat: 27.9506, lon: -82.4572 },
    { name: "Bakersfield", state: "CA", lat: 35.3733, lon: -119.0187 },
    { name: "Anaheim", state: "CA", lat: 33.8366, lon: -117.9143 },
    { name: "Honolulu", state: "HI", lat: 21.3069, lon: -157.8583 },
    { name: "Aurora", state: "CO", lat: 39.7294, lon: -104.8319 },
    { name: "Santa Ana", state: "CA", lat: 33.7455, lon: -117.8677 },
    { name: "Corpus Christi", state: "TX", lat: 27.8006, lon: -97.3964 },
    { name: "Riverside", state: "CA", lat: 33.9533, lon: -117.3962 },
    { name: "St. Louis", state: "MO", lat: 38.6270, lon: -90.1994 },
    { name: "Lexington", state: "KY", lat: 38.0406, lon: -84.4587 },
    { name: "Stockton", state: "CA", lat: 37.9577, lon: -121.2908 },
    { name: "Pittsburgh", state: "PA", lat: 40.4406, lon: -79.9959 },
    { name: "Saint Paul", state: "MN", lat: 44.9537, lon: -93.0900 },
    { name: "Anchorage", state: "AK", lat: 61.2181, lon: -149.9003 },
    { name: "Cincinnati", state: "OH", lat: 39.1031, lon: -84.5120 },
    { name: "Henderson", state: "NV", lat: 36.0395, lon: -114.9817 },
    { name: "Plano", state: "TX", lat: 33.0198, lon: -96.6989 },
    { name: "Newark", state: "NJ", lat: 40.7357, lon: -74.1724 },
    { name: "Lincoln", state: "NE", lat: 40.8136, lon: -96.7026 },
    { name: "Toledo", state: "OH", lat: 41.6528, lon: -83.5379 },
    { name: "Orlando", state: "FL", lat: 28.5383, lon: -81.3792 },
    { name: "St. Petersburg", state: "FL", lat: 27.7676, lon: -82.6403 },
    { name: "Jersey City", state: "NJ", lat: 40.7178, lon: -74.0431 },
    { name: "Chula Vista", state: "CA", lat: 32.6401, lon: -117.0842 },
    { name: "Fort Lauderdale", state: "FL", lat: 26.1224, lon: -80.1373 },
    { name: "Santa Rosa", state: "CA", lat: 38.4404, lon: -122.7141 },
    { name: "Providence", state: "RI", lat: 41.8240, lon: -71.4128 },
    { name: "Springfield", state: "MA", lat: 42.1015, lon: -72.5898 },
    { name: "Dayton", state: "OH", lat: 39.7589, lon: -84.1916 },
    { name: "Salinas", state: "CA", lat: 36.6777, lon: -121.6555 },
    { name: "Salem", state: "OR", lat: 44.9429, lon: -123.0351 },
    { name: "Pasadena", state: "TX", lat: 29.6911, lon: -95.2091 },
    { name: "Rockford", state: "IL", lat: 42.2711, lon: -89.0940 },
    { name: "Pomona", state: "CA", lat: 34.0551, lon: -117.7500 },
    { name: "Hayward", state: "CA", lat: 37.6688, lon: -122.0808 },
    { name: "Alexandria", state: "VA", lat: 38.8048, lon: -77.0469 },
    { name: "Lakewood", state: "CO", lat: 39.7047, lon: -105.0814 },
    { name: "Hollywood", state: "FL", lat: 26.0112, lon: -80.1495 },
    { name: "Mesquite", state: "TX", lat: 32.7668, lon: -96.6072 },
    { name: "Peoria", state: "AZ", lat: 33.5806, lon: -112.2374 },
    { name: "Rochester", state: "NY", lat: 43.1566, lon: -77.6088 },
    { name: "Escondido", state: "CA", lat: 33.1192, lon: -117.0864 },
    { name: "Mobile", state: "AL", lat: 30.6954, lon: -88.0399 },
    { name: "Gulfport", state: "MS", lat: 30.3674, lon: -89.1028 },
    { name: "Springfield", state: "IL", lat: 39.7817, lon: -89.6501 },
    { name: "Warren", state: "MI", lat: 42.5145, lon: -83.0247 },
    { name: "Fremont", state: "CA", lat: 37.5485, lon: -121.9886 },
    { name: "Fayetteville", state: "NC", lat: 35.0527, lon: -78.8784 },
    { name: "Shreveport", state: "LA", lat: 32.5252, lon: -93.7502 },
    { name: "Ann Arbor", state: "MI", lat: 42.2808, lon: -83.7430 },
    { name: "Santa Clarita", state: "CA", lat: 34.3917, lon: -118.5426 },
    { name: "Hartford", state: "CT", lat: 41.7658, lon: -72.6734 },
    { name: "Concord", state: "CA", lat: 37.9780, lon: -122.0311 },
    { name: "Evansville", state: "IN", lat: 37.9716, lon: -87.5711 },
    { name: "South Bend", state: "IN", lat: 41.6764, lon: -86.2550 },
    { name: "Elk Grove", state: "CA", lat: 38.4088, lon: -121.3716 },
    { name: "Gainesville", state: "FL", lat: 29.6516, lon: -82.3248 },
    { name: "Thornton", state: "CO", lat: 39.8681, lon: -104.9720 },
    { name: "Denton", state: "TX", lat: 33.2148, lon: -97.1331 },
    { name: "Orange", state: "CA", lat: 33.7879, lon: -117.8531 },
    { name: "Charleston", state: "SC", lat: 32.7765, lon: -79.9311 },
    { name: "Visalia", state: "CA", lat: 36.3302, lon: -119.2921 },
    { name: "Roseville", state: "CA", lat: 38.7521, lon: -121.2880 },
    { name: "Cedar Rapids", state: "IA", lat: 41.9779, lon: -91.6656 },
    { name: "Elizabethtown", state: "KY", lat: 37.7040, lon: -85.9281 },
    { name: "Palm Bay", state: "FL", lat: 27.9943, lon: -80.6706 },
    { name: "Spartanburg", state: "SC", lat: 34.9496, lon: -81.9324 },
    { name: "Flint", state: "MI", lat: 43.0345, lon: -83.7111 },
    { name: "Killeen", state: "TX", lat: 31.1171, lon: -97.7278 },
    { name: "Lafayette", state: "LA", lat: 30.2241, lon: -92.0198 },
    { name: "West Valley City", state: "UT", lat: 40.4915, lon: -112.0014 },
    { name: "Burbank", state: "CA", lat: 34.1808, lon: -118.3090 },
    { name: "Manchester", state: "NH", lat: 42.9956, lon: -71.4548 },
    { name: "San Mateo", state: "CA", lat: 37.5630, lon: -122.3255 },
    { name: "Green Bay", state: "WI", lat: 44.5133, lon: -88.0133 },
    { name: "Round Rock", state: "TX", lat: 30.5083, lon: -97.6789 },
    { name: "Baton Rouge", state: "LA", lat: 30.4515, lon: -91.1871 },
    { name: "Deltona", state: "FL", lat: 28.9516, lon: -81.2668 },
    { name: "Iowa City", state: "IA", lat: 41.6611, lon: -91.5302 },
    { name: "Brockton", state: "MA", lat: 42.0834, lon: -71.0186 },
    { name: "Edison", state: "NJ", lat: 40.5187, lon: -74.4121 },
    { name: "Las Cruces", state: "NM", lat: 32.3199, lon: -106.7637 },
    { name: "North Charleston", state: "SC", lat: 32.8546, lon: -79.9748 },
    { name: "Poway", state: "CA", lat: 32.9628, lon: -117.0359 },
    { name: "Tuscaloosa", state: "AL", lat: 33.2098, lon: -87.5692 },
    { name: "Boca Raton", state: "FL", lat: 26.3684, lon: -80.1029 },
    { name: "Santa Maria", state: "CA", lat: 34.9530, lon: -120.2557 },
    { name: "Terre Haute", state: "IN", lat: 39.4667, lon: -87.4139 },
    { name: "Odessa", state: "TX", lat: 31.8457, lon: -102.3676 },
    { name: "College Station", state: "TX", lat: 30.6280, lon: -96.3344 },
    { name: "Westminster", state: "CO", lat: 39.8367, lon: -105.0372 },
    { name: "Charleston", state: "WV", lat: 38.3498, lon: -81.6326 },
    { name: "Kenosha", state: "WI", lat: 42.5820, lon: -87.8213 },
    { name: "Slidell", state: "LA", lat: 30.2749, lon: -89.7173 },
    { name: "San Marcos", state: "CA", lat: 33.1434, lon: -117.1661 },
    { name: "Fort Smith", state: "AR", lat: 35.3859, lon: -94.3985 },
    { name: "Murfreesboro", state: "TN", lat: 35.8456, lon: -86.3903 },
    { name: "Antioch", state: "CA", lat: 38.0049, lon: -121.8058 },
    { name: "Beaverton", state: "OR", lat: 45.4871, lon: -122.8037 },
    { name: "Roanoke", state: "VA", lat: 37.2709, lon: -79.9414 },
    { name: "Lewisville", state: "TX", lat: 33.0462, lon: -96.9942 },
    { name: "Greensboro", state: "NC", lat: 36.0726, lon: -79.7920 },
    { name: "Clarksville", state: "TN", lat: 36.5298, lon: -87.3595 },
    { name: "Lafayette", state: "IN", lat: 40.4167, lon: -86.8753 },
    { name: "Lansing", state: "MI", lat: 42.7325, lon: -84.5555 },
    { name: "Laredo", state: "TX", lat: 27.5306, lon: -99.4803 },
    { name: "Visalia", state: "CA", lat: 36.3302, lon: -119.2921 },
    { name: "Inglewood", state: "CA", lat: 33.9618, lon: -118.3531 }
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

    const updateTextColor = async () => {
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
