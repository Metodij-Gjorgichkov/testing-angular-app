import { Component, signal } from '@angular/core';
/*import { RouterOutlet } from '@angular/router';*/
import { Home } from './home/home';
import { Header } from './components/header/header';

@Component({
  imports: [Home, Header],
  selector: 'app-root',
  styles: [
    `
      p {
        background-color: red;
      }
      main {
        padding: 16px;
      }
    `
  ],
  template: `
   <app-header></app-header>
   <main>
     <app-home></app-home>
   </main>
  `,
})
export class App {
  protected readonly title = signal('first-ng-app');
}
