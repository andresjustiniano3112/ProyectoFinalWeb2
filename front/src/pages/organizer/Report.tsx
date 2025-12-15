import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventReport } from "../../services/event.service";

const OrganizerReport = () => {
  const { id } = useParams();
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    if (id) {
      getEventReport(Number(id)).then(setReport);
    }
  }, [id]);

  if (!report) return <p>Cargando...</p>;

  return (
    <div className="container mt-4">
      <h3>Reporte del evento</h3>
      <ul className="list-group">
        <li className="list-group-item">Inscritos: {report.totalInscriptions}</li>
        <li className="list-group-item">Ingresaron: {report.entered}</li>
        <li className="list-group-item">Cupos disponibles: {report.availableSpots}</li>
      </ul>
    </div>
  );
};

export default OrganizerReport;
