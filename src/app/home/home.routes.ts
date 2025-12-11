import { Routes } from '@angular/router';
import { Home } from './home';
import { Profile } from './profile/profile';
import { Faq } from './faq/faq';

export const routes: Routes = [
  { path: '', component: Home },          
  { path: 'profile', component: Profile }, 
  { path: 'faq', component: Faq },        
];
