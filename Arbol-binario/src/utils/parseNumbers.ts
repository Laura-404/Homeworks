export const parseNumbers = (texto: string): number[] => {
  return texto
    .trim()
    .split(/\s+/)
    .map((item) => Number(item))
    .filter((item) => !Number.isNaN(item));
};