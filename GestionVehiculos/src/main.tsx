import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import { ListaEnlazada } from "./PuntosParcial/LinkedList"
import { ListaDoble } from "./PuntosParcial/ListaDoble"
import { ListaCircular } from "./PuntosParcial/ListaCircular"
import { ListaCircularDoble } from "./PuntosParcial/ListaCircularDoble"

const disponibles = new ListaEnlazada()
const historial = new ListaDoble()
const destacados = new ListaCircular()
const inversionistas = new ListaCircularDoble()

disponibles.append({ modelo: "Rambo", año: 2020, placa: "ABC-123" })
disponibles.append({ modelo: "Toyota", año: 2021, placa: "AKE-222" })

destacados.append({ modelo: "Susuki", año: 2020, placa: "KCL-111" })
destacados.append({ modelo: "Aldo", año: 2021, placa: "BUV-296" })

inversionistas.append({ nombre: "Carlos" })
inversionistas.append({ nombre: "Laura" })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App
      disponibles={disponibles}
      historial={historial}
      destacados={destacados}
      inversionistas={inversionistas}
    />
  </StrictMode>
)