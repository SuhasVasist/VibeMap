import { useState } from "react";
import MoodSelector from "./componets/MoodSelector";

function App() {
  const [mood, setMood] = useState("");

  return (
    <div>
      <h1>VibeMap</h1>

      <MoodSelector onSelectMood={setMood} />

      <p>Selected mood: {mood || "None"}</p>
    </div>
  );
}

export default App;


