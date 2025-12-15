import { useState } from "react";
import { createEvent } from "../../services/event.service";

const CreateEvent = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    dateTime: "",
    location: "",
    capacity: 0,
    price: 0,
    image: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await createEvent({
      ...form,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
    });

    alert("Evento creado correctamente");
  };

  return (
    <div className="container mt-4">
      <h3>Crear evento</h3>

      <input className="form-control mb-2" name="title" placeholder="Título"
        onChange={handleChange} />

      <textarea className="form-control mb-2" name="description"
        placeholder="Descripción"
        onChange={handleChange} />

      <input className="form-control mb-2" type="datetime-local"
        name="dateTime" onChange={handleChange} />

      <input className="form-control mb-2" name="location"
        placeholder="Ubicación (texto)"
        onChange={handleChange} />

      <input className="form-control mb-2" type="number"
        name="capacity" placeholder="Capacidad"
        onChange={handleChange} />

      <input className="form-control mb-2" type="number"
        name="price" placeholder="Precio"
        onChange={handleChange} />

      <input
        type="text"
        className="form-control mb-2"
        name="image"
        placeholder="URL del afiche (imagen)"
        value={form.image}
        onChange={handleChange}
      />


      <input className="form-control mb-2" name="latitude"
        placeholder="Latitud"
        onChange={handleChange} />

      <input className="form-control mb-2" name="longitude"
        placeholder="Longitud"
        onChange={handleChange} />

      <button className="btn btn-success" onClick={handleSubmit}>
        Crear evento
      </button>
    </div>
  );
};

export default CreateEvent;
