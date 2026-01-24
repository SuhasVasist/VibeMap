// ✅ 1. IMPORTS — TOP ONLY
import { useState } from "react";

import Navbar from "../components/Navbar";
import MoodSelector from "../components/MoodSelector";
import FilterBar from "../components/FilterBar";
import PlaceList from "../components/PlaceList";
import MapView from "../components/MapView";

import { placesByMood } from "../data/mockplaces";

// ✅ 2. COMPONENT FUNCTION
function Home() {
  const [selectedMood, setSelectedMood] = useState(null);

  const [filters, setFilters] = useState({
    sortBy: "",
    price: "",
    rating: ""
  });

  const places = selectedMood ? placesByMood[selectedMood] || [] : [];

  let filteredPlaces = [...places];

  filteredPlaces = filteredPlaces.filter((place) => {
    if (filters.price && place.price != filters.price) return false;
    if (filters.rating && place.rating < filters.rating) return false;
    return true;
  });

  if (filters.sortBy === "rating") {
    filteredPlaces.sort((a, b) => b.rating - a.rating);
  }

  if (filters.sortBy === "distance") {
    filteredPlaces.sort((a, b) => a.distance - b.distance);
  }

  if (filters.sortBy === "popularity") {
    filteredPlaces.sort((a, b) => b.popularity - a.popularity);
  }

  return (
    <div className="home">
      <Navbar />

      <MoodSelector onSelectMood={setSelectedMood} />

      {selectedMood && (
        <>
          <h2 style={{ paddingLeft: "20px" }}>
            Recommendations for{" "}
            <span style={{ textTransform: "capitalize" }}>
              {selectedMood.replace("_", " ")}
            </span>
          </h2>

          <FilterBar filters={filters} setFilters={setFilters} />
          <PlaceList places={filteredPlaces} />
          <MapView />
        </>
      )}
    </div>
  );
}

// ✅ 3. EXPORT — BOTTOM ONLY
export default Home;

