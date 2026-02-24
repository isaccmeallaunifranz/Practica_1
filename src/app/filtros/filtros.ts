import { Component, signal } from '@angular/core';

interface FiltroConfig {
  brillo: number;      // 0-200 (100 = normal)
  contraste: number;   // 0-200 (100 = normal)
  blur: number;        // 0-20px
  saturacion: number;  // 0-200 (100 = normal)
}

@Component({
  selector: 'app-filtros',
  templateUrl: './filtros.html',
  styleUrls: ['./filtros.css']
})
export class FiltrosComponent {
  filtroConfig = signal<FiltroConfig>({
    brillo: 100,
    contraste: 100,
    blur: 0,
    saturacion: 100
  });

  // Calcula el string de filtro CSS
  get filtroCSS(): string {
    const config = this.filtroConfig();
    return `brightness(${config.brillo}%) contrast(${config.contraste}%) blur(${config.blur}px) saturate(${config.saturacion}%)`;
  }

  // Filtros preestablecidos
  aplicarBlancoNegro() {
    this.filtroConfig.set({
      brillo: 100,
      contraste: 120,
      blur: 0,
      saturacion: 0  // Sin saturación = blanco y negro
    });
  }

  aplicarSepia() {
    this.filtroConfig.set({
      brillo: 110,
      contraste: 90,
      blur: 0,
      saturacion: 30
    });
  }

  aplicarVintage() {
    this.filtroConfig.set({
      brillo: 120,
      contraste: 80,
      blur: 1,
      saturacion: 70
    });
  }

  aplicarClassico() {
    this.filtroConfig.set({
      brillo: 95,
      contraste: 110,
      blur: 0,
      saturacion: 100
    });
  }

  // Actualizar parámetros individuales
  actualizarBrillo(event: Event) {
    const valor = +(event.target as HTMLInputElement).value;
    const config = this.filtroConfig();
    this.filtroConfig.set({ ...config, brillo: valor });
  }

  actualizarContraste(event: Event) {
    const valor = +(event.target as HTMLInputElement).value;
    const config = this.filtroConfig();
    this.filtroConfig.set({ ...config, contraste: valor });
  }

  actualizarBlur(event: Event) {
    const valor = +(event.target as HTMLInputElement).value;
    const config = this.filtroConfig();
    this.filtroConfig.set({ ...config, blur: valor });
  }

  reset() {
    this.filtroConfig.set({
      brillo: 100,
      contraste: 100,
      blur: 0,
      saturacion: 100
    });
  }
}