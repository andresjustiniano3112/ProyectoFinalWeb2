import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

interface Props {
  lat: number;
  lng: number;
  title: string;
}

const EventMap = ({ lat, lng, title }: Props) => {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={15}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lng]}>
        <Popup>{title}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default EventMap;
