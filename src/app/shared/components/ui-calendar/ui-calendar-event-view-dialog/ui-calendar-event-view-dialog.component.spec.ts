import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiCalendarEventViewDialogComponent } from './ui-calendar-event-view-dialog.component';

describe('UiCalendarEventViewDialogComponent', () => {
  let component: UiCalendarEventViewDialogComponent;
  let fixture: ComponentFixture<UiCalendarEventViewDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UiCalendarEventViewDialogComponent]
    });
    fixture = TestBed.createComponent(UiCalendarEventViewDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
