import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";
import { useEffect, useState, useRef } from "react";

// 🔴 Define the custom Red Icon for the selected stop
const redIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// 🔵 Define the default Blue Icon for unselected stops
const defaultIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MapPicker({ onLocationSelect }) {
  const [busStops, setBusStops] = useState([]);
  const [selectedStop, setSelectedStop] = useState(null);
  const [error, setError] = useState("");
  const mapRef = useRef(null);

  // 📍 AITD AREA (Mapusa/Assagao)
  const CENTER = [15.58, 73.81];

  useEffect(() => {
    const fetchBusStops = async () => {
      const query = `
        [out:json];
        (
          node["highway"="bus_stop"](around:20000,${CENTER[0]},${CENTER[1]});
          node["public_transport"="platform"](around:20000,${CENTER[0]},${CENTER[1]});
        );
        out;
      `;

      try {
        const response = await fetch("https://overpass-api.de/api/interpreter", {
          method: "POST",
          body: query
        });

        if (!response.ok) throw new Error("Map server is busy");

        const data = await response.json();
        const filtered = data.elements.filter((stop) => stop.tags?.name);
        setBusStops(filtered);
      } catch (err) {
        console.log(err);
        setError("Failed to load bus stops. The map server might be busy.");
      }
    };

    fetchBusStops();
  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (mapRef.current) {
        mapRef.current.invalidateSize();
      }
    }, 300);
  }, []);

  const handleSelectStop = (stop) => {
    const selected = {
      lat: stop.lat,
      lon: stop.lon, // ✅ FIXED: Changed lng to lon so MiniMap and MongoDB can read it!
      name: stop.tags?.name
    };

    setSelectedStop(stop.id);
    onLocationSelect(selected);
  };

  return (
    <div style={{ width: "100%" }}>
      {error && <p style={{ color: "#ff4d4d", fontSize: "13px", fontWeight: "bold" }}>⚠️ {error}</p>}
      
      {selectedStop && (
        <div style={styles.selectedBox}>
          Selected Stop:{" "}
          <b>{busStops.find((s) => s.id === selectedStop)?.tags?.name}</b>
        </div>
      )}

      <MapContainer
        center={CENTER}
        zoom={12} // Zoomed out slightly to see more stops
        ref={mapRef} 
        style={{
          height: "350px", // Shorter height so it fits well on mobile screens
          width: "100%",
          borderRadius: "12px",
          zIndex: 0,
          border: "1px solid #444"
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />

        {busStops.map((stop) => (
          <Marker
            key={stop.id}
            position={[stop.lat, stop.lon]}
            icon={selectedStop === stop.id ? redIcon : defaultIcon}
            eventHandlers={{
              click: () => handleSelectStop(stop)
            }}
          >
            <Popup>
              <div>
                <b>{stop.tags?.name}</b>
                <br />

              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

const styles = {
  selectedBox: {
    background: "linear-gradient(to right, #ff7a00, #ff9500)", // Changed to match your app's orange theme
    color: "white",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "10px",
    textAlign: "center",
    fontWeight: "bold",
    border: "1px solid #cc6600"
  }
};