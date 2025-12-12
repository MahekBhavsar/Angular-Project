import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
//import { INJECTOR } from '@angular/core';
@Component({
  selector: 'app-notfound',

  templateUrl: './notfound.html',
  styleUrl: './notfound.css',
})
export class Notfound {
   /*protected readonly router = inject(Router);

  gotohome() {
    this.router.navigate(['/home']);*/
constructor (private router : Router){}
gotohome()
{
  this.router.navigate(['/home']);
}
}
 

