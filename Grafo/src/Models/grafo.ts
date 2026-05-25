export interface Ciudad {
  id: string;
  nombre: string;
}

export interface Persona {
  id: string;
  nombre: string;
  edad: number;
  ciudadId: string;
}

export interface NodoGrafo {
  id: string;
  nombre: string;
  tipo: "persona" | "ciudad";
  edad?: number;
  color?: string;
  size?: number;
}

export interface EnlaceGrafo {
  source: string;
  target: string;
}

export interface DatosGrafo {
  nodes: NodoGrafo[];
  links: EnlaceGrafo[];
}