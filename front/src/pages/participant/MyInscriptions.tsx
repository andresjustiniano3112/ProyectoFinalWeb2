import { useEffect, useState } from "react";
import {
  getMyInscriptions,
  cancelInscription,
} from "../../services/inscription.service";
import type { Inscription } from "../../types/Inscription";
import { Link } from "react-router-dom";

const MyInscriptions = () => {
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);

  useEffect(() => {
    getMyInscriptions().then(setInscriptions);
  }, []);

  const handleCancel = async (id: number) => {
    await cancelInscription(id);
    setInscriptions(inscriptions.filter((i) => i.id !== id));
  };

  return (
    <div className="container mt-4">
      <h3>Mis inscripciones</h3>

      <ul className="list-group">
        {inscriptions.map((i) => (
          <li key={i.id} className="list-group-item d-flex justify-content-between">
            <span>
              {i.Event.title} – <strong>{i.status}</strong>
            </span>

            <div>
              <Link
                to={`/participant/qr/${i.id}`}
                className="btn btn-primary btn-sm me-2"
              >
                Ver QR
              </Link>

              {i.status === "PENDING" && (
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleCancel(i.id)}
                >
                  Cancelar
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyInscriptions;
