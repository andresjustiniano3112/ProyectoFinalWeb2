import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPublicEvents } from "../../services/event.service";


const EventList = () => {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    getPublicEvents().then(setEvents);
  }, []);

  return (
    <div className="container mt-4">
      <h2>Eventos próximos</h2>

      <div className="row">
        {events.map((event) => {
          const imageUrl =
            event.imageUrl && event.imageUrl.startsWith("http")
              ? event.imageUrl
              : "https://media.istockphoto.com/id/1158845830/es/foto/fondo-de-hormig%C3%B3n-vac%C3%ADo-oscuro-textura.jpg?s=612x612&w=0&k=20&c=v4sPt5pO2sisTQhNr0Gw_7FWzOXADHc6ll57TT-H1-I=";

          return (
            <div className="col-md-4 mb-4" key={event.id}>
              <div className="card h-100">
                <img
                  src={imageUrl}
                  className="card-img-top"
                  alt="portada"
                  style={{ height: "200px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5 className="card-title">{event.title}</h5>
                  <p className="card-text">{event.description}</p>

                  <p>
                    <b>Fecha:</b>{" "}
                    {event.dateTime
                      ? new Date(event.dateTime).toLocaleString()
                      : "No definida"}
                  </p>

                  <p>
                    <b>Lugar:</b> {event.location || "No especificado"}
                  </p>

                  <Link
                    to={`/public/events/${event.id}`}
                    className="btn btn-primary"
                  >
                    Ver detalle
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventList;
