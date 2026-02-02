import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsShowComponent } from './events-show';

describe('EventsShow', () => {
  let component: EventsShowComponent;
  let fixture: ComponentFixture<EventsShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventsShowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventsShowComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
