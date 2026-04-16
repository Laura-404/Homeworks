import { useState } from "react";
import { auth } from "../firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Register() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const registrar = async () => {
    try {
      await createUserWithEmailAndPassword(auth, correo, password);
      alert("Usuario creado");
      navigate("/");
    } catch (error: any) {
      alert(error.message);
    }
  };

    return (
    <div className="auth-container">
        <div className="auth-box">
        <h2>Registro</h2>

        <div className="auth-form">
            <input
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="Correo"
            />

            <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            />

            <button onClick={registrar}>Registrar</button>
        </div>

        <p className="auth-link-text">¿Ya tienes cuenta?</p>
        <button onClick={() => navigate("/login")}>
            Volver al login
        </button>
        </div>
    </div>
    );
}