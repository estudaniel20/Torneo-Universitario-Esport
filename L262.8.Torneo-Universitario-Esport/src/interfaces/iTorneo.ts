
export interface iTorneo {
  onNuevaInscripcion(callback: () => void): void;
  reportar(datos: {
    nombre: string;
    montoPagar: number;
    cuposSala: number;
    pozoTotal: number;
    porcentajeEscuadra: number;
    porcentajeEscuadrasConCoach: number;
    totalEstaciones: number;
  }): void;
}