import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

export default function MiniMap({ lat, lon, name }) {
  if (!lat || !lon) return null; // Don't render if no coordinates are provided

  return (
    <div style={styles.mapWrapper}>
      <MapContainer 
        center={[lat, lon]} 
        zoom={14} 
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        zoomControl={false} // Hides the +/- buttons for a cleaner look
        dragging={false}    // Prevents accidental scrolling
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />
        <Marker position={[lat, lon]}>
          <Popup>{name}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

const styles = {
  mapWrapper: {
    height: "150px", // Small and compact
    width: "100%",
    borderRadius: "10px",
    overflow: "hidden",
    border: "1px solid #444",
    marginTop: "10px",
    marginBottom: "5px"
  }
};