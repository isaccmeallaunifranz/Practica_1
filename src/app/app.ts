import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FiltrosComponent } from './filtros/filtros';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FiltrosComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mi-proyecto');
}