import type { Ciudad, Persona } from "../Models/grafo";

export const ciudades: Ciudad[] = [
  {
    id: "cali",
    nombre: "Cali",
  },
  {
    id: "bogota",
    nombre: "Bogotá",
  },
  {
    id: "medellin",
    nombre: "Medellín",
  },
];

export const personas: Persona[] = [
  {
    id: "ana",
    nombre: "Ana",
    edad: 22,
    ciudadId: "cali",
  },
  {
    id: "luis",
    nombre: "Luis",
    edad: 25,
    ciudadId: "bogota",
  },
  {
    id: "maria",
    nombre: "María",
    edad: 20,
    ciudadId: "cali",
  },
  {
    id: "pedro",
    nombre: "Pedro",
    edad: 30,
    ciudadId: "medellin",
  },
  {
    id: "sofia",
    nombre: "Sofía",
    edad: 24,
    ciudadId: "bogota",
  },
];