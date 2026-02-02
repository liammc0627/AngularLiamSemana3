import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'evento-item',
  standalone: true,
  imports: [],
  templateUrl: './evento-item.html',
  styleUrl: './evento-item.css'
})
export class EventoItemComponent {
  @Input() evento!: any;
  @Output() deleteEvent = new EventEmitter<void>();
  borrarClick() {
    this.deleteEvent.emit();
  }
}
