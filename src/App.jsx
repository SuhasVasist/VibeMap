import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MoodSelector from "./componets/MoodSelector";
import PlaceList from "./componets/PlaceList";
import MapView from "./componets/MapView";
import { placesByMood } from "./data/mockPlaces";
import PlaceDetails from "./pages/PlaceDetails";

function App() {
  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <h1 style={{ textAlign: "center" }}>VibeMap 🌍</h1>
              <p style={{ textAlign: "center", color: "#555" }}>
                Find places that match your vibe
              </p>

              <MoodSelector
                selectedMood={selectedMood}
                onSelectMood={setSelectedMood}
              />

              {selectedMood && (
                <>
                  <h2 style={{ paddingLeft: "20px" }}>
                    Recommendations for{" "}
                    <span style={{ textTransform: "capitalize" }}>
                      {selectedMood.replace("_", " ")}
                    </span>
                  </h2>

                  <PlaceList places={placesByMood[selectedMood]} />

                  <MapView places={placesByMood[selectedMood]} />
                </>
              )}
            </>
          }
        />

        {/* PLACE DETAILS PAGE */}
        <Route path="/place/:id" element={<PlaceDetails />} />
      </Routes>
    </div>
  );
}

export default App;
