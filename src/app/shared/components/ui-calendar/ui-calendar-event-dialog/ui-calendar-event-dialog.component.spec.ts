import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiCalendarEventDialogComponent } from './ui-calendar-event-dialog.component';

describe('UiCalendarEventDialogComponent', () => {
  let component: UiCalendarEventDialogComponent;
  let fixture: ComponentFixture<UiCalendarEventDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UiCalendarEventDialogComponent]
    });
    fixture = TestBed.createComponent(UiCalendarEventDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
