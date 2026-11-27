import { iInscripcion } from "../interfaces/iInscripcion.js";

export default class vInscripcionPlain implements iInscripcion {
  private vista: HTMLElement;
  private inNombre: HTMLInputElement;
  private selTipo: HTMLSelectElement;
  private chkMiembroClub: HTMLInputElement;
  private inSuplentes: HTMLInputElement;
  private chkTieneCoach: HTMLInputElement
  private rowMiembroClub: HTMLElement;
  private rowSuplentes: HTMLElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;

  constructor() {
    this.vista = document.getElementById("inscripcion") as HTMLElement;
    this.inNombre = document.getElementById("ins_inNombre") as HTMLInputElement;
    this.selTipo = document.getElementById("ins_selTipo") as HTMLSelectElement;
    this.chkMiembroClub = document.getElementById("ins_chkMiembroClub") as HTMLInputElement;
    this.inSuplentes = document.getElementById("ins_inSuplentes") as HTMLInputElement;
    this.chkTieneCoach = document.getElementById("ins_chkTieneCoach") as HTMLInputElement;
    this.rowMiembroClub = document.getElementById("ins_rowMiembroClub") as HTMLElement;
    this.rowSuplentes = document.getElementById("ins_rowSuplentes") as HTMLElement;
    this.btCancelar = document.getElementById("ins_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("ins_btAceptar") as HTMLButtonElement;

    this.selTipo.onchange = () => this.actualizarCampos();
  }

  private actualizarCampos(): void {
    if (this.selTipo.value === "escuadra") {
      this.rowSuplentes.hidden = false;
      this.rowMiembroClub.hidden = true;
    } else {
      this.rowSuplentes.hidden = true;
      this.rowMiembroClub.hidden = false;
    }
  }

  get nombre(): string {
    return this.inNombre.value.trim();
  }
  get tipoEscuadra(): boolean {
    return this.selTipo.value === "escuadra";
  }
  get miembroClub(): boolean {
    return this.chkMiembroClub.checked;
  }
  get suplentes(): number {
    return this.inSuplentes ? +this.inSuplentes.value : 0;
  }
  get tieneCoach(): boolean {
    return this.chkTieneCoach ? this.chkTieneCoach.checked : false;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.inNombre.value = "";
    this.selTipo.value = "individual";
    this.chkMiembroClub.checked = false;
    this.inSuplentes.value = "0";
    if (this.chkTieneCoach) this.chkTieneCoach.checked = false;
    this.actualizarCampos();
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}