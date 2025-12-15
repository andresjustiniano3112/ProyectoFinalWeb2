import { useEffect, useState } from "react";
import { getPublicEvents } from "../../services/event.service";
import { inscribeToEvent } from "../../services/inscription.service";
import type { Event } from "../../types/Event";

const ParticipantEventList = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getPublicEvents().then(setEvents);
  }, []);

  const handleInscription = async (id: number) => {
    try {
      await inscribeToEvent(id);
      setMessage("Inscripción realizada correctamente");
    } catch (error: any) {
      if (error.response?.data?.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("Error al inscribirse");
      }
    }
  };

  return (
    <div className="container mt-4">
      <h3>Eventos disponibles</h3>

      {message && <div className="alert alert-info">{message}</div>}

      <div className="row">
        {events.map((event) => (
          <div className="col-md-4 mb-3" key={event.id}>
            <div className="card">
              <div className="card-body">
                <h5>{event.title}</h5>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => handleInscription(event.id)}
                >
                  Inscribirse
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParticipantEventList;
