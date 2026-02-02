import { Injectable } from '@angular/core';
import { IEvent } from '../../../interfaces/i-event';

// El error dice que {} no es válido.
// Debes añadir { providedIn: 'root' } dentro de los paréntesis.
@Injectable({
  providedIn: 'root'
})
export class EventoService {
  private events: IEvent[] = [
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

  getEventos(): IEvent[] {
    return this.events;
  }
}
