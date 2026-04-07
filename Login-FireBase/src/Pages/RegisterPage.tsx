import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

export default function RegisterPage() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  const { registrarUsuario, mensajeError, usuario } = useContext(AuthContext);
  const navegar = useNavigate();

  async function manejarRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const registroExitoso = await registrarUsuario(correo, contrasena);

    if (registroExitoso) {
      navegar("/tareas", { replace: true });
    }
  }

  if (usuario) {
    navegar("/tareas");
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Register</h1>

        <form onSubmit={manejarRegister}>
          <div>
            <input
              type="email"
              placeholder="Correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
            />
          </div>

          <button type="submit">Registrarse</button>
        </form>

        {mensajeError && <p>{mensajeError}</p>}

        <p>
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="register-link">
            Ir a Login
          </Link>
        </p>
      </div>
    </div>
  );
}