import { useState } from "react"
import './index.css'
import './App.css'

interface AppProps {
  disponibles: any
  historial: any
  destacados: any
  inversionistas: any
}

export default function App({ disponibles, historial}: AppProps) {

  const [listaDisponibles, setListaDisponibles] = useState(disponibles.getAll())
  const [listaHistorial, setListaHistorial] = useState(historial.getAll())

  function alquilar(vehiculo: any) {

    const eliminado = disponibles.remove(vehiculo)

    if (eliminado !== null) {
      historial.append(eliminado)
    }

    setListaDisponibles(disponibles.getAll())
    setListaHistorial(historial.getAll())
  }

  return (
    <div className="container">
      <h1>Gestión de Vehículos</h1>

      <section>
        <h2>Vehículos Disponibles</h2>
        <div className="lista">
          {listaDisponibles.map((vehiculo: any, index: number) => (
            <div key={index} className="item">
              <p><strong>{vehiculo.modelo}</strong></p>
              <p>Año: {vehiculo.año}</p>
              <p>Placa: {vehiculo.placa}</p>

              <button onClick={() => alquilar(vehiculo)}>
                Alquilar
              </button>

            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Historial</h2>
        <p>Total de transacciones: {listaHistorial.length}</p>
      </section>
    </div>
  )
}
