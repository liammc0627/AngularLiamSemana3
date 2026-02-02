import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventoItemComponent } from './evento-item';

describe('EventoItem', () => {
  let component: EventoItemComponent;
  let fixture: ComponentFixture<EventoItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventoItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventoItemComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
