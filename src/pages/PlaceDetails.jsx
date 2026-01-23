 import { useParams, Link } from "react-router-dom";
import { placesByMood } from "../data/mockPlaces";

function PlaceDetails() {
  const { id } = useParams();

  // Convert string id to number
  const placeId = Number(id);

  // Flatten all places into one array
  const allPlaces = Object.values(placesByMood).flat();

  // Find the selected place
  const place = allPlaces.find((p) => p.id === placeId);

  if (!place) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Place not found 😕</h2>
        <Link to="/">← Go back</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/" style={{ textDecoration: "none" }}>
        ← Back to VibeMap
      </Link>

      <h1 style={{ marginTop: "10px" }}>{place.name}</h1>

      <p style={{ color: "#555" }}>{place.category}</p>

      <p>⭐ Rating: {place.rating}</p>
      <p>📍 Distance: {place.distance}</p>

      <p
        style={{
          marginTop: "12px",
          fontStyle: "italic",
          color: "#666"
        }}
      >
        {place.vibe}
      </p>
    </div>
  );
}

export default PlaceDetails;

