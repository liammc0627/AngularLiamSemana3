import { Pipe, PipeTransform } from '@angular/core';
import { IEvent } from '../../interfaces/i-event';
@Pipe({
  name: 'eventFilter',
  standalone: true
})
export class EventFilterPipe implements PipeTransform {

  transform(events: IEvent[], filterBy: string): IEvent[] {
    const filter = filterBy ? filterBy.toLocaleLowerCase() : null;

    return filter
      ? events.filter(evt =>
          evt.title.toLocaleLowerCase().includes(filter) ||
          evt.description.toLocaleLowerCase().includes(filter)
        )
      : events;
  }
}
