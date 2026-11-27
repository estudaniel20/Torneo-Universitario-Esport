export abstract class mInscripcion {
  protected _nombre: string;

  constructor({ nombre }: { nombre: string }) {
    this._nombre = nombre.trim();
  }

  set nombre(valor: string) {
    this._nombre = valor.trim();
  }

  get nombre(): string {
    return this._nombre;
  }
  protected get cupoBase(): number {
    return 1;
  }

  // Contratos polimórficos: cada subclase calcula su propio monto y cupos
  abstract montoPagar(): number;
  abstract cuposSala(): number;
}