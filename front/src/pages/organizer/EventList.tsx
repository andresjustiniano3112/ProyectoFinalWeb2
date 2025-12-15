import { useEffect, useState } from "react";
import { getOrganizerEvents } from "../../services/event.service";
import { Link } from "react-router-dom";

const OrganizerEventList = () => {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    getOrganizerEvents().then(setEvents);
  }, []);

  return (
    <div className="container mt-4">
      <h3>Mis eventos</h3>

      <ul className="list-group">
        {events.map((e) => (
          <li key={e.id} className="list-group-item d-flex justify-content-between">
            {e.title}
            <div>
              <Link to={`/organizer/events/${e.id}/inscriptions`} className="btn btn-primary btn-sm me-2">
                Inscripciones
              </Link>
              <Link to={`/organizer/events/${e.id}/report`} className="btn btn-secondary btn-sm">
                Reporte
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrganizerEventList;
