import PlaceCard from "./PlaceCard";

function PlaceList({ places }) {
  if (!places || places.length === 0) {
    return (
      <p
        style={{
          padding: "20px",
          color: "#777",
          fontStyle: "italic"
        }}
      >
        No places match this vibe yet 😕
      </p>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        flexWrap: "wrap"
      }}
    >
      {places.map((place) => (
        <PlaceCard key={place.id} place={place} />
      ))}
    </div>
  );
}

export default PlaceList;

