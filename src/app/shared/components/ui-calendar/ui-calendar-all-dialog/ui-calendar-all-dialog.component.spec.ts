import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiCalendarAllDialogComponent } from './ui-calendar-all-dialog.component';

describe('UiCalendarAllDialogComponent', () => {
  let component: UiCalendarAllDialogComponent;
  let fixture: ComponentFixture<UiCalendarAllDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UiCalendarAllDialogComponent]
    });
    fixture = TestBed.createComponent(UiCalendarAllDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
