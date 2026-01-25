import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IEvent } from '../../../interfaces/i-event';

import { EventFilterPipe } from '../event-filter-pipe';

@Component({
  selector: 'app-events-show',
  standalone: true,
  imports: [CommonModule, FormsModule, EventFilterPipe],
  templateUrl: './events-show.html',
  styleUrl: './events-show.css'
})
export class EventsShowComponent {
  search: string = '';

  newEvent: IEvent = {
    title: '',
    description: '',
    image: '',
    price: 0,
    date: ''
  };

  events: IEvent[] = [
    {
      title: 'Evento con tigre',
      image: '/tigre.jpg',
      date: '2024-03-15',
      description: 'Descripción del primer evento.',
      price: 23.95
    },
    {
      title: 'Evento de paisaje',
      image: '/paisaje.jpg',
      date: '2024-04-20',
      description: 'Otro evento de prueba.',
      price: 15.50
    }
  ];


  addEvent() {
    this.events.push({ ...this.newEvent });
    this.newEvent = { title: '', description: '', image: '', price: 0, date: '' };
  }

  changeImage(fileInput: HTMLInputElement) {
    if (!fileInput.files || fileInput.files.length === 0) { return; }
    const reader: FileReader = new FileReader();
    reader.readAsDataURL(fileInput.files[0]);
    reader.addEventListener('loadend', e => {
      this.newEvent.image = reader.result as string;
    });
  }

  orderDate() {
    this.search = '';
    this.events.sort((a, b) => a.date.localeCompare(b.date));
  }

  orderPrice() {
    this.search = '';
    this.events.sort((a, b) => a.price - b.price);
  }
}
