import { Link } from "react-router-dom";

function PlaceCard({ place }) {
  return (
    <Link
      to={`/place/${place.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        style={{
          border: "1px solid #eaeaea",
          borderRadius: "14px",
          padding: "16px",
          width: "260px",
          backgroundColor: "#fff",
          boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
          cursor: "pointer"
        }}
      >
        <h3 style={{ marginBottom: "6px" }}>{place.name}</h3>
        <p style={{ margin: "4px 0", color: "#555" }}>
          {place.category}
        </p>
        <p style={{ margin: "4px 0" }}>⭐ {place.rating}</p>
        <p style={{ margin: "4px 0" }}>{place.distance}</p>
        <p style={{ fontStyle: "italic", color: "#777" }}>
          {place.vibe}
        </p>
      </div>
    </Link>
  );
}

export default PlaceCard;

