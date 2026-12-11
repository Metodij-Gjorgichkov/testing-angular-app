import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styles: [
    `
      p {
        background-color: red;
      }
    `
  ],
  template: `
    <h1>Hello, {{ title() }}</h1>
    <p>Hello world</p>

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('first-ng-app');
}
