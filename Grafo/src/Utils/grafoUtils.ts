import type {
    Ciudad,
    DatosGrafo,
    NodoGrafo,
    Persona,
} from "../Models/grafo";

export function crearDatosDelGrafo(
  personas: Persona[],
  ciudades: Ciudad[]
): DatosGrafo {
  const nodosCiudades: NodoGrafo[] = ciudades.map((ciudad) => {
    return {
      id: ciudad.id,
      nombre: ciudad.nombre,
      tipo: "ciudad",
      color: "#4db6ac",
      size: 700,
    };
  });

  const nodosPersonas: NodoGrafo[] = personas.map((persona) => {
    return {
      id: persona.id,
      nombre: persona.nombre,
      tipo: "persona",
      edad: persona.edad,
      color: "#90caf9",
      size: 400,
    };
  });

  const enlaces = personas.map((persona) => {
    return {
      source: persona.id,
      target: persona.ciudadId,
    };
  });

  return {
    nodes: [...nodosCiudades, ...nodosPersonas],
    links: enlaces,
  };
}

export function buscarPersonasPorCiudad(
  personas: Persona[],
  ciudades: Ciudad[],
  ciudadId: string
): Persona[] {
  const ciudadExiste = ciudades.find((ciudad) => ciudad.id === ciudadId);

  if (!ciudadExiste) {
    return [];
  }

  const personasFiltradas = personas.filter((persona) => {
    return persona.ciudadId === ciudadId;
  });

  return personasFiltradas;
}

export function obtenerNombreCiudad(
  ciudades: Ciudad[],
  ciudadId: string
): string {
  const ciudadEncontrada = ciudades.find((ciudad) => {
    return ciudad.id === ciudadId;
  });

  if (!ciudadEncontrada) {
    return "Ciudad no encontrada";
  }

  return ciudadEncontrada.nombre;
}