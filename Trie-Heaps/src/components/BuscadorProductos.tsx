import { useEffect, useState } from "react";
import { Trie } from "../utils/Trie";
import { productos } from "../data/Productos";
import type { Producto } from "../models/Producto";

const trie = new Trie();

for (let i = 0; i < productos.length; i++) {
  trie.insert(productos[i].name, productos[i].popularity);
}

export function BuscadorProductos() {
  const [busqueda, setBusqueda] = useState("");
  const [resultados, setResultados] = useState<Producto[]>([]);
  const [cantidadTop, setCantidadTop] = useState(2);

  useEffect(() => {
    if (busqueda.trim() === "") {
      setResultados([]);
      return;
    }

    const productosEncontrados = trie.searchTopK(busqueda, cantidadTop);
    setResultados(productosEncontrados);
  }, [busqueda, cantidadTop]);

  return (
    <div>
      <h1>Smart Search Engine</h1>

      <p>
        Busca productos por prefijo y muestra los más populares usando Trie y
        Heap.
      </p>

      <div>
        <label>Buscar producto:</label>
        <input
          type="text"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          placeholder="Ejemplo: air"
        />
      </div>

      <div>
        <label>Top K:</label>
        <input
          type="number"
          value={cantidadTop}
          onChange={(evento) => setCantidadTop(Number(evento.target.value))}
          min="1"
        />
      </div>

      <h2>Resultados</h2>

      {resultados.length === 0 && busqueda.trim() !== "" && (
        <p>No se encontraron productos con ese prefijo.</p>
      )}

      {busqueda.trim() === "" && <p>Escribe un prefijo para buscar.</p>}

      <ul>
        {resultados.map((producto) => (
          <li key={producto.name}>
            {producto.name} - Popularidad: {producto.popularity}
          </li>
        ))}
      </ul>
    </div>
  );
}