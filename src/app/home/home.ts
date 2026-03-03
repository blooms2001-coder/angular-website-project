import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',  // Point to correct HTML file
  styleUrls: ['./home.scss']  // Correct path to SCSS if using SCSS
})
export class HomeComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit(): void {
    this.title.setTitle('Health Meal Planning - Home');
    this.meta.addTag({ name: 'description', content: 'Discover healthy meal planning tips and recipes for a balanced lifestyle.' });
  }
}