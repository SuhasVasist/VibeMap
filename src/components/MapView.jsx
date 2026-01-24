import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { Link} from "react-router-dom";
const defaultIcon = new L.Icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = defaultIcon;
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";

function ChangeMapView({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);

  return null;
}

function MapView({ places }) {
  const centerPosition =
    places && places.length > 0
      ? [places[0].lat, places[0].lng]
      : [12.9716, 77.5946];

  return (
    <div style={{ height: "450px", width: "100%", marginTop: "20px" }}>
      <MapContainer
        center={centerPosition}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 👇 THIS is the magic */}
        <ChangeMapView center={centerPosition} />
        {places &&
          places.map((place) => (
            <Marker
              key={place.id}
              position={[place.lat, place.lng]}
            >
              <Popup>
  <div style={{ minWidth: "160px" }}>
    <h4 style={{ margin: "0 0 4px 0" }}>{place.name}</h4>

    <p style={{ margin: "2px 0", fontSize: "13px" }}>
      {place.category}
    </p>

    <p style={{ margin: "2px 0" }}>⭐ {place.rating}</p>

    <p
      style={{
        marginTop: "6px",
        fontStyle: "italic",
        color: "#555"
      }}
    >
      {place.vibe}
    </p>

    <Link
      to={`/place/${place.id}`}
      style={{
        display: "inline-block",
        marginTop: "8px",
        fontSize: "13px",
        color: "#007bff",
        textDecoration: "none",
        fontWeight: "bold"
      }}
    >
      View details →
    </Link>
  </div>
</Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
}

export default MapView;

