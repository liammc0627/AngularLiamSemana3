import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventsShowComponent } from './events-show/events-show';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EventsShowComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'EjerciciosLiam';
}
