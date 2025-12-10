import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Home } from './home/home';
//import { Fqa } from './fqa/fqa';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,Home,RouterLink],
  //template : ` <marquee><h1> Good Afternoon Everyone 🌞 </h1> </marquee> <H2>TODAY WE WILL LEARN TWO WAY BINDING `,
/*styles: [
  'h1 { color: blue; font-size: 100px; font-family: "Poppins", sans-serif; }',
  'h2 { color: orange; font-size: 50px; font-family: "Poppins", sans-serif; text-align: center;}'
]*/
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('GOOD');
}
