import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function FormularioLogin() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensajeError, setMensajeError] = useState("");

  const { iniciarSesion } = useContext(AuthContext);
  const navegar = useNavigate();

  function manejarLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const accesoPermitido = iniciarSesion(correo, contrasena);

    if (accesoPermitido) {
      setMensajeError("");
      navegar("/stack-libros", { replace: true });
      return;
    }

    setMensajeError("Correo o contraseña incorrectos");
  }

  return (
    <form onSubmit={manejarLogin}>
      <div>
        <label>Email</label>
        <br />
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />
      </div>

      <div>
        <label>Password</label>
        <br />
        <input
          type="password"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />
      </div>

      <button type="submit">Login</button>

      {mensajeError && <p>{mensajeError}</p>}
    </form>
  );
}