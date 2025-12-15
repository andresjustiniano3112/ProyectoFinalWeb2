import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventById } from "../../services/event.service";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    if (id) {
      getEventById(Number(id)).then(setEvent);
    }
  }, [id]);

  if (!event) return <p className="text-center mt-4">Cargando...</p>;

  const imageUrl =
    event.image ||
    event.poster ||
    "https://via.placeholder.com/600x300?text=Sin+afiche";

  return (
    <div className="container mt-4">
      <h2>{event.title}</h2>

      <img
        src={imageUrl}
        className="img-fluid mb-3"
        alt="Afiche"
        style={{ maxHeight: "400px", objectFit: "cover" }}
      />

      <p>{event.description}</p>

      <p>
        <b>Fecha:</b>{" "}
        {event.dateTime
          ? new Date(event.dateTime).toLocaleString()
          : "Fecha no definida"}
      </p>

      <p>
        <b>Lugar:</b> {event.location || "No especificado"}
      </p>

      {/* MAPA */}
      {event.latitude && event.longitude && (
        <MapContainer
          center={[event.latitude, event.longitude]}
          zoom={15}
          style={{ height: "300px", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={[event.latitude, event.longitude]}>
            <Popup>{event.title}</Popup>
          </Marker>
        </MapContainer>
      )}
    </div>
  );
};

export default EventDetail;
