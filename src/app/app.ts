import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MainComponent} from './components/main-component/main-component';

@Component({
  imports: [RouterOutlet, MainComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('03-web-crud-movies-angular22');
}
