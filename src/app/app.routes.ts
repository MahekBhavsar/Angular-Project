import { Routes } from '@angular/router';
import { Service } from './service/service';
import { Contact } from './contact/contact';
import { Notfound } from './notfound/notfound';
import { About } from './about/about';

export const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.routes')
      .then(m => m.routes)
  },
  { path: 'service', component: Service },
  { path: 'contact', component: Contact },
  { path: 'about', component: About },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: Notfound }
];
