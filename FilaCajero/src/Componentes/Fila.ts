import type { Persona } from "../Models/Persona";

export class Fila {
  personas: Persona[];

  constructor() {
    this.personas = [];
  }

  enqueue(persona: Persona) {
    this.personas.push(persona);
  }

  dequeue(): Persona | null {
    if (this.personas.length === 0) {
      return null;
    }

    return this.personas.shift() || null;
  }

  peek(): Persona | null {
    if (this.personas.length === 0) {
      return null;
    }

    return this.personas[0];
  }

  size(): number {
    return this.personas.length;
  }

  isEmpty(): boolean {
    return this.personas.length === 0;
  }

  obtenerPersonas(): Persona[] {
    return [...this.personas];
  }
}