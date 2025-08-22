import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiCalendarCellComponent } from './ui-calendar-cell.component';

describe('UiCalendarCellComponent', () => {
  let component: UiCalendarCellComponent;
  let fixture: ComponentFixture<UiCalendarCellComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UiCalendarCellComponent]
    });
    fixture = TestBed.createComponent(UiCalendarCellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
