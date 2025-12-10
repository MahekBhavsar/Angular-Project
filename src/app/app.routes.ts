import { Routes } from '@angular/router';
import { Service } from './service/service';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Notfound } from './notfound/notfound';
import { About } from './about/about';

export const routes: Routes = [
  {path : 'service', component : Service} ,
  {path : 'contact', component : Contact} ,
  {path : 'home', component : Home} ,
  {path : 'about', component : About} ,
  {path : '', redirectTo:'home',pathMatch:"full" },
  {path: '**',component:Notfound}

];
