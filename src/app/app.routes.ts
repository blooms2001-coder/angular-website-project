import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';  // Use 'Home' instead of 'home.component'
import { AboutComponent } from './about/about';  // Use 'About' instead of 'about.component'
import { BlogComponent } from './blog/blog';  // Use 'Blog' instead of 'blog.component'

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'blog', component: BlogComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' }  // Default route to Home
];