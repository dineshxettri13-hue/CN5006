// Week 8 Portfolio: "My Mood Weather Widget"
// Student: Dinesh Gharti | ID: 3215166 | Lab Group 24
import { useState, useEffect } from "react";
import Sunny from "./Sunny.svg";
import Rainy from "./Rainy.svg";
import Cloudy from "./Cloudy.svg";

function WeatherMoodWidget({ weather }) {
  // state for the image to display and the number of clicks
  const [image, setImage] = useState(Sunny);
  const [mood, setMood] = useState("");
  const [count, setCount] = useState(0);

  // useEffect runs when the weather prop changes and picks the matching image and mood
  useEffect(() => {
    const weatherImages = { Sunny, Rainy, Cloudy };
    const weatherMoods = {
      Sunny: "Happy and full of energy!",
      Rainy: "Cosy - time for a hot drink.",
      Cloudy: "Calm and relaxed.",
    };
    setImage(weatherImages[weather] || Sunny);
    setMood(weatherMoods[weather] || "Feeling good");
  }, [weather]);

  // click handler increases the "how this weather makes me feel" counter
  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="weather-widget">
      <h3>{weather}</h3>
      <img src={image} alt={weather} width="64" height="64" />
      <p>{mood}</p>
      <button type="button" onClick={handleClick}>
        I feel this! ({count})
      </button>
    </div>
  );
}
export default WeatherMoodWidget;
