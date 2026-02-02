import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IEvent } from '../../../interfaces/i-event';

@Component({
  selector: 'evento-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './evento-add.html',
  styleUrl: './evento-add.css'
})
export class EventoAdd {
  @Output() eventAdded = new EventEmitter<IEvent>();

  newEvent: IEvent = {
    title: '', description: '', image: '', price: 0, date: ''
  };

  changeImage(fileInput: HTMLInputElement) {
    if (!fileInput.files || fileInput.files.length === 0) { return; }
    const reader: FileReader = new FileReader();
    reader.readAsDataURL(fileInput.files[0]);
    reader.addEventListener('loadend', () => {
      this.newEvent.image = reader.result as string;
    });
  }

  enviarEvento() {
    this.eventAdded.emit({ ...this.newEvent });
    this.newEvent = { title: '', description: '', image: '', price: 0, date: '' };
  }
}
