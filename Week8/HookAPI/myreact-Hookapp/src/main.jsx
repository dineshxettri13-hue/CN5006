import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ClickCounter from './Counter'
import EmojiCounter from './EmojeeCounter'
import WeatherMoodWidget from './WeatherMoodWidget'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClickCounter/>
    <EmojiCounter pic='Love'/>
    <EmojiCounter pic='Sad'/>
    <EmojiCounter pic='Like'/>
    <h2>My Mood Weather Widget</h2>
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      <WeatherMoodWidget weather="Sunny" />
      <WeatherMoodWidget weather="Rainy" />
      <WeatherMoodWidget weather="Cloudy" />
    </div>
  </StrictMode>,
)
