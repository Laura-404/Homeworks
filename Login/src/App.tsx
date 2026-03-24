import { Routes, Route } from "react-router-dom";
import LoginPage from "./Pages/LoginPage";
import StackLibrosPage from "./Pages/StackLibrosPage";
import FilaCajeroPage from "./Pages/FilaCajeroPage";
import PrivateRoute from "./Componentes/Auth/PrivateRoute";
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/stack-libros"
        element={
          <PrivateRoute>
            <StackLibrosPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/fila-cajero"
        element={
          <PrivateRoute>
            <FilaCajeroPage />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;