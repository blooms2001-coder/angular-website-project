import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';  // Import RouterModule
import { routes } from './app.routes';  // Import routes from app.routes.ts

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],  // Import RouterModule here
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('my-seo-website');
}