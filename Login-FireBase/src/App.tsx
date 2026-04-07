import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";
import TasksPage from "./Pages/TasksPage";
import PrivateRoute from "./Components/Auth/PrivateRoute";
import { TasksProvider } from "./Context/TasksContext";
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/tareas"
        element={
          <PrivateRoute>
            <TasksProvider>
              <TasksPage />
            </TasksProvider>
          </PrivateRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;