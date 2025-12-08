import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template : ` <marquee><h1> Good Evening ❤️ </h1> </marquee>`,
 styles: ['h1 { color: pink; font-size: 100px; font-family: "Poppins", sans-serif; }']
  //templateUrl: './app.html',
  //styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('GOOD');
}
