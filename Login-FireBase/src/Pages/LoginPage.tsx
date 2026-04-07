import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  const { iniciarSesion, mensajeError, usuario } = useContext(AuthContext);
  const navegar = useNavigate();

  async function manejarLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const accesoPermitido = await iniciarSesion(correo, contrasena);

    if (accesoPermitido) {
      navegar("/tareas", { replace: true });
    }
  }

  if (usuario) {
    navegar("/tareas");
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Login</h1>

        <form onSubmit={manejarLogin}>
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

          <button type="submit">Iniciar sesión</button>
        </form>

        {mensajeError && <p>{mensajeError}</p>}

        <p>
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="register-link">
            Ir a Register
          </Link>
        </p>
      </div>
    </div>
  );
}