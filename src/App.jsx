import Search from "./Components/Search";
import Result from "./Components/Result";
import { useState } from "react";
import axios from "axios";
function App() {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState([]);
  const [history, setHistory] = useState([]);
  const changeSearch = (value) => {
    setSearch(value);
  }

  const searchWeatherHandler = () => {

    if (search !== "") {
      axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=c4c51d3e907e625cd7e5490b22764556&units=metric`
      )
        .then(
          (response) => {
            if (history.indexOf(search) === -1) {
              setHistory(
                [
                  ...history,
                  search
                ]
              )
            }
            // console.log(response.data);
            setWeather(response.data);
          }
        ).catch(
          (error) => {
            console.log(error);
          }
        )
    }
  }

  const historySearchHandler = async (data) => {
    setSearch(data)
    if (data !== "") {
      axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${data}&appid=3265874a2c77ae4a04bb96236a642d2f&units=metric`
      )
        .then(
          (response) => {
            if (history.indexOf(data) === -1) {
              setHistory(
                [
                  ...history,
                  data
                ]
              )
            }
            // console.log(response.data);
            setWeather(response.data);
          }
        ).catch(
          (error) => {
            console.log(error);
          }
        )
    }
  }

  // useEffect(
  //   () => {
  //     if(search !== ""){
  //        getWeatherData();
  //     }
  //   },
  //   [search]
  // )

 return (
  <div className="relative min-h-screen w-full bg-gradient-to-br from-indigo-500 to-gray-900 flex flex-col items-center p-5 overflow-hidden">
    {/* Animated gradient blobs */}
    <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

    {/* Search Bar with Heading */}
    <Search
      searchData={search}
      eventHandler={changeSearch}
      searchWeather={searchWeatherHandler}
    />

    {/* Weather Result */}
    <div className="w-full max-w-[1240px] mt-6 relative z-10">
      <Result
        weatherData={weather}
        historyData={history}
        historySearch={historySearchHandler}
      />
    </div>
  </div>
);

}

export default App;
