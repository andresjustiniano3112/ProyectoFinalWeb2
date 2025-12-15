import { useState } from "react";
import { validateQR } from "../../services/validation.service";

const ValidateQR = () => {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleValidate = async () => {
    setError("");
    setResult(null);

    if (!token.trim()) {
      setError("Ingresá el token del QR");
      return;
    }

    try {
      const res = await validateQR(token);
      setResult(res);
    } catch {
      setError("QR inválido o error de validación");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Validación de ingreso</h3>

      <div className="mb-3">
        <input
          className="form-control"
          placeholder="Token del QR"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
      </div>

      <button className="btn btn-primary mb-3" onClick={handleValidate}>
        Validar
      </button>

      {error && <div className="alert alert-danger">{error}</div>}

      {result && (
        <div className="alert alert-success">
          <p><strong>Estado:</strong> {result.status}</p>
          {result.participant && (
            <p><strong>Participante:</strong> {result.participant}</p>
          )}
          {result.event && (
            <p><strong>Evento:</strong> {result.event}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ValidateQR;
