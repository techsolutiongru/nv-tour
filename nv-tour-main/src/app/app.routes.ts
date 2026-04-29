import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { Services } from './pages/services/services';
import { PartnershipsComponent } from './pages/partnerships/partnerships';
import { Blog } from './pages/blog/blog';

export const routes: Routes = [
  { path: '', component: HomeComponent },      
  { path: 'sobre', component: AboutComponent },  
  { path: 'servicos', component: Services },
  { path: 'parcerias', component: PartnershipsComponent },
  { path: 'blog', component: Blog },
  { path: '**', redirectTo: '' }
];