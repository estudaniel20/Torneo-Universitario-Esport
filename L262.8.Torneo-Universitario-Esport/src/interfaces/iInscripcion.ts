// interfaces/IInscripcion.ts
export interface iInscripcion {
  get nombre(): string;
  get tipoEscuadra(): boolean;   // true = Escuadra, false = Individual
  get miembroClub(): boolean;
  get suplentes(): number;
  get tieneCoach(): boolean;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}