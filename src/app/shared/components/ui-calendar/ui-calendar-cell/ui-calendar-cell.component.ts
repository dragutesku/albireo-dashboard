import { UiCalendarService } from './../ui-calendar.service';
import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Day } from '../../../models/calendar';
import { UiCalendarEventDialogComponent } from '../ui-calendar-event-dialog/ui-calendar-event-dialog.component';
import { UiCalendarEventViewDialogComponent } from '../ui-calendar-event-view-dialog/ui-calendar-event-view-dialog.component';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-ui-calendar-cell',
    templateUrl: './ui-calendar-cell.component.html',
    styleUrls: ['./ui-calendar-cell.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class UiCalendarCellComponent implements OnInit {
  private _month!: number;
  private _monthData!: Day;

  /**
   *
   *
   * @type {Day}
   * @memberof UiCalendarCellComponent
   */
  @Input()
    set monthData(value: Day) {
      this._monthData = value;
      // console.log('Month data', value);
    }

    get monthData(): Day {
      return this._monthData;
    }

  /**
   *
   *
   * @memberof UiCalendarCellComponent
   */
  @Input()
  set monthInView(value: number) {
    this._month = value;

    this.monthName = this.months[this.monthInView].substring(0, 3);
    this.isCurrentMonth = value === this.currentMonth;
  }

  get monthInView(): number {
    return this._month;
  }

  currentDay: number = new Date().getDate();
  currentMonth: number = Number(new Date().getMonth() + 1);
  currentYear: number = Number(new Date().getFullYear());

  isCurrentDay: boolean = false;
  isCurrentMonth: boolean = false;

  months: any = {
    1: 'January',
    2: 'February',
    3: 'March',
    4: 'April',
    5: 'May',
    6: 'June',
    7: 'July',
    8: 'August',
    9: 'September',
    10: 'October',
    11: 'November',
    12: 'December',
  };

  monthName: string = '';

  eventsOfDay: any[] = [];

  constructor(private dialog: MatDialog, private uiCalendarService: UiCalendarService) {}

  handleAddEventDialog(e: Event): void {
    e.stopPropagation();

    const dialogRef = this.dialog.open(UiCalendarEventDialogComponent, {
      hasBackdrop: true,
      disableClose: false,
      autoFocus: true,
      backdropClass: 'bg-transparent',
      data: { description: 'Add a new event' },
    });

    dialogRef.afterClosed().subscribe((eventData: any) => {
      // this.addedEvents = [...this.addedEvents, ...[eventData]];
      // console.log(eventData);
      this.uiCalendarService.handleEventData$(eventData);
    });
  }

  handleViewEventDialog(e: Event, eventData: any) {
    e.stopPropagation();

    const dialogRef = this.dialog.open(UiCalendarEventViewDialogComponent, {
      hasBackdrop: true,
      disableClose: false,
      autoFocus: true,
      backdropClass: 'bg-transparent',
      data: eventData,
    });
  }

  ngOnInit(): void {
    // get current day
    if (
      this.monthData.month === this.currentMonth &&
      this.monthData.monthDay === this.currentDay &&
      this.monthData.year === this.currentYear
    ) {
      this.isCurrentDay = !this.isCurrentDay;
    }


    this.eventsOfDay = [...this.eventsOfDay, ...this.monthData.events ?? []];
  }
}
