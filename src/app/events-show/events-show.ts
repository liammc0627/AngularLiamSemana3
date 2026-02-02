import { Component, OnInit, inject } from '@angular/core'; // Añadimos OnInit e inject (Pág 11-12)
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IEvent } from '../../../interfaces/i-event';
import { EventFilterPipe } from '../event-filter-pipe';
import { EventoItemComponent } from '../evento-item/evento-item';
import { EventoAdd } from '../evento-add/evento-add';
import { EventoService } from '../services/evento';
@Component({
  selector: 'app-events-show',
  standalone: true,
  imports: [CommonModule, FormsModule, EventFilterPipe, EventoItemComponent, EventoAdd],
  templateUrl: './events-show.html',
  styleUrl: './events-show.css'
})
export class EventsShowComponent implements OnInit {
  search: string = '';

  events: IEvent[] = [];
  private eventoService = inject(EventoService);
  ngOnInit() {
    this.events = this.eventoService.getEventos();
  }

  borrarEvento(evento: IEvent) {
    this.events = this.events.filter(e => e !== evento);
  }

  addEvent(nuevoEvento: IEvent) {
    this.events = [...this.events, nuevoEvento];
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
