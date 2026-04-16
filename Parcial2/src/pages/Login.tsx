import { useState } from "react";
import { auth } from "../firebase/config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, correo, password);
      alert("Login correcto");
      navigate("/");
    } catch (error: any) {
      alert(error.message);
    }
  };

    return (
        <div className="auth-container">
            <div className="auth-box">
            <h2>Login</h2>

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

                <button onClick={login}>Entrar</button>
            </div>

            <p className="auth-link-text">No tienes cuenta?</p>
            <button onClick={() => navigate("/register")}>
                Ir a registro
            </button>
            </div>
        </div>
    );
}