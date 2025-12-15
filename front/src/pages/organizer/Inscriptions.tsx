import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getEventInscriptions,
  reviewPayment,
} from "../../services/inscription.service";

const OrganizerInscriptions = () => {
  const { id } = useParams();
  const [inscriptions, setInscriptions] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      getEventInscriptions(Number(id)).then(setInscriptions);
    }
  }, [id]);

  const handleReview = async (inscriptionId: number, status: "APPROVED" | "REJECTED") => {
    await reviewPayment(inscriptionId, status);
    setInscriptions((prev) =>
      prev.map((i) =>
        i.id === inscriptionId ? { ...i, status } : i
      )
    );
  };

  return (
    <div className="container mt-4">
      <h3>Inscripciones</h3>

      <ul className="list-group">
        {inscriptions.map((i) => (
          <li key={i.id} className="list-group-item d-flex justify-content-between">
            {i.User.fullName} – <strong>{i.status}</strong>

            {i.status === "PENDING" && (
              <div>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => handleReview(i.id, "APPROVED")}
                >
                  Aprobar
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleReview(i.id, "REJECTED")}
                >
                  Rechazar
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrganizerInscriptions;
