import { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  changeUserPassword,
  updateUserRole,
} from "../../services/user.service";

const roles = ["PARTICIPANT", "ORGANIZER", "VALIDATOR", "ADMIN"];

const AdminUsers = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "PARTICIPANT",
  });
  const [message, setMessage] = useState("");

  const loadUsers = () => {
    getUsers().then(setUsers);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreate = async () => {
    try {
      await createUser(form);
      setForm({ fullName: "", email: "", password: "", role: "PARTICIPANT" });
      setMessage("Usuario creado correctamente");
      loadUsers();
    } catch {
      setMessage("Error al crear usuario");
    }
  };

  const handleEdit = async (id: number) => {
    const fullNameInput = prompt("Nuevo nombre:");
    const emailInput = prompt("Nuevo email:");

    const data: { fullName?: string; email?: string } = {};

    if (fullNameInput) data.fullName = fullNameInput;
    if (emailInput) data.email = emailInput;

    if (Object.keys(data).length === 0) return;

    await updateUser(id, data);
    loadUsers();
  };


  const handlePassword = async (id: number) => {
    const password = prompt("Nueva contraseña:");
    if (!password) return;

    await changeUserPassword(id, password);
    alert("Contraseña actualizada");
  };

  const handleRole = async (id: number, role: string) => {
    await updateUserRole(id, role);
    loadUsers();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar usuario?")) return;
    await deleteUser(id);
    loadUsers();
  };

  return (
    <div className="container mt-4">
      <h3>Administración de usuarios</h3>

      {message && <div className="alert alert-info">{message}</div>}

      {/* CREAR USUARIO */}
      <div className="card p-3 mb-4">
        <h5>Crear usuario</h5>
        <input
          className="form-control mb-2"
          placeholder="Nombre completo"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="form-control mb-2"
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <select
          className="form-select mb-2"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <button className="btn btn-success" onClick={handleCreate}>
          Crear usuario
        </button>
      </div>

      {/* LISTA */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.fullName}</td>
              <td>{u.email}</td>
              <td>
                <select
                  className="form-select"
                  value={u.role}
                  onChange={(e) => handleRole(u.id, e.target.value)}
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-1"
                  onClick={() => handleEdit(u.id)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-sm btn-secondary me-1"
                  onClick={() => handlePassword(u.id)}
                >
                  Contraseña
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(u.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
