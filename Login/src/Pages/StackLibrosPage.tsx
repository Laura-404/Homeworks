import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { Stack } from "../Estructuras/Stack";
import type { Libro } from "../Models/Libro";
import FormularioLibro from "../Componentes/StackLibros/FormularioLibro";

export default function StackLibrosPage() {
  const { usuario, cerrarSesion } = useContext(AuthContext);
  const navegar = useNavigate();

  const [stackLibros] = useState(() => {
    const stack = new Stack();

    stack.push({
      nombre: "Gatos Guerreros",
      isbn: "9789585305946",
      autor: "Erin Hunter",
      editorial: "Salamandra",
    });

    stack.push({
      nombre: "Proyecto Hail Mary",
      isbn: "9788418037016",
      autor: "Andy Weir",
      editorial: "Nova",
    });

    stack.push({
      nombre: "Hormigas: El origen",
      isbn: "9789588263816",
      autor: "Lucas Garcia",
      editorial: "UAO",
    });

    return stack;
  });

  const [libros, setLibros] = useState(stackLibros.obtenerElementos());

  const agregarLibro = (libro: Libro) => {
    stackLibros.push(libro);
    setLibros(stackLibros.obtenerElementos());
  };

  function manejarLogout() {
    cerrarSesion();
    navegar("/", { replace: true });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Challenge 4 - Stack de Libros</h1>

      <p><strong>Usuario actual:</strong> {usuario?.correo}</p>

      <button onClick={manejarLogout}>Logout</button>

      <div style={{ marginTop: "15px", marginBottom: "20px" }}>
        <Link to="/fila-cajero">Ir a FilaCajero</Link>
      </div>

      <FormularioLibro agregarLibro={agregarLibro} />

      <h2 style={{ marginTop: "40px" }}>Lista de Libros</h2>

      {libros.map((libro, index) => (
        <div
          key={index}
          style={{ border: "1px solid black", margin: "5px", padding: "5px" }}
        >
          <p><strong>Nombre:</strong> {libro.nombre}</p>
          <p><strong>ISBN:</strong> {libro.isbn}</p>
          <p><strong>Autor:</strong> {libro.autor}</p>
          <p><strong>Editorial:</strong> {libro.editorial}</p>
        </div>
      ))}
    </div>
  );
}