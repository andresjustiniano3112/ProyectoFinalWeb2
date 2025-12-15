import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMyQR } from "../../services/inscription.service";

const ShowQR = () => {
  const { id } = useParams();
  const [qr, setQr] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => {
    if (id) {
      getMyQR(Number(id)).then((res) => {
        setQr(res.qrImage);
        setToken(res.token);
      });
    }
  }, [id]);

  const copyToken = () => {
    navigator.clipboard.writeText(token);
    alert("Token copiado");
  };

  return (
    <div className="container mt-4 text-center">
      <h3>Mi código QR</h3>

      {qr && <img src={qr} alt="QR" className="mb-3" />}

      {token && (
        <>
          <p className="text-muted small break-all">
            {token}
          </p>

          <button className="btn btn-outline-primary btn-sm" onClick={copyToken}>
            Copiar token
          </button>
        </>
      )}
    </div>
  );
};

export default ShowQR;
