import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Header, RouterOutlet],
  selector: 'app-root',
  styles: [
    `
      p {
        background-color: red;
      }
      main {
        padding: 16px;
      }
    `,
  ],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
})
export class App {
  protected readonly title = signal('first-ng-app');
}
