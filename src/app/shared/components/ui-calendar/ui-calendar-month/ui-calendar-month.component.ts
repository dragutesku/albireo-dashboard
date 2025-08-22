import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Day } from '../../../models/calendar';
import { Observable, Subscription, Subject } from 'rxjs';
import { CommonModule } from '@angular/common';
import { UiCalendarCellComponent } from '../ui-calendar-cell/ui-calendar-cell.component';

@Component({
    selector: 'app-ui-calendar-month',
    templateUrl: './ui-calendar-month.component.html',
    styleUrls: ['./ui-calendar-month.component.scss'],
    standalone: true,
    imports: [CommonModule, UiCalendarCellComponent]
})
export class UiCalendarMonthComponent implements OnInit, OnDestroy {
  private _monthData!: Day[];
  private _month!: number;
  private _year!: number;

  /** Calendar Data */
  @Input()
    set monthData(value: Day[]) {
      this.getCurrentMonthDays(value);
      this._monthData = value;
      // console.log(this.currentMonth);
    }

    get monthData(): Day[] {
      return this._monthData;
    }

  /** Current Year */
  @Input()
    set year(value: number) {
      this._year = value;
      if (this.monthData) {
        this.getCurrentMonthDays(this.monthData);
      }
    }

    get year(): number {
      return this._year;
    }

  /** Current Month */
  @Input()
    set month(value: number) {
      this._month = value;
      if (this.monthData) {
        this.getCurrentMonthDays(this.monthData);
      }
    }

    get month(): number {
      return this._month;
    }


  prevMonth: any[] = [];
  currentMonth: any[] = [];
  nextMonth: any[] = [];


  /**
   *
   * @param prevMonth
   * @param weekDay
   * @returns
   */
  getPrevMonthRemainder(prevMonth: Day[], weekDay: number) {
    if (weekDay !== 1) {
      if (weekDay === 0) {
        return this.prevMonth.slice(-6);
      }

      if (weekDay === 6 && this.currentMonth.length === 31) {
        return this.prevMonth.slice(-5);
      }

      return prevMonth.slice(-(weekDay - 1));
    };

    return [];
  }

  /**
   *
   * @param nextMonth
   * @param currentMonth
   * @param weekDay
   * @returns
   */
  getNextMonthRemainder(nextMonth: Day[], currentMonth: Day[], weekDay: number) {
    if (weekDay === 0) {
      if (currentMonth.length === 30) {
        return nextMonth.slice(0, 6);
      }

      if (currentMonth.length === 31) {
        return nextMonth.slice(0, 5);
      }
    }

    if (weekDay === 1) {
      return nextMonth.slice(0, 42 - currentMonth.length);
    }

    return nextMonth.slice(0, 42 - currentMonth.length - (weekDay - 1));
  }

  /**
   *
   */
  getCurrentMonthDays(calendarData: Day[]) {
    // Previous month data
    if (this.month !== 1) {
      this.prevMonth = calendarData.filter(day => day.month === this.month - 1 && day.year === this.year);
    } else {
      this.prevMonth = calendarData.filter(day => day.month === 12 && day.year === this.year - 1);
    }

    // Current month data
    this.currentMonth = calendarData.filter(day => day.month === this.month && day.year === this.year);

    // Next month data
    if (this.month !== 12) {
      this.nextMonth = calendarData.filter(day => day.month === this.month + 1 && day.year === this.year);
    } else {
      this.nextMonth = calendarData.filter(day => day.month === 1 && day.year === this.year + 1);
    }

    // Create the current month
    this.currentMonth.forEach(day => {
      if (day.monthDay === 1) {
        this.currentMonth = [
          ...this.getPrevMonthRemainder(this.prevMonth,  day.weekDay),
          ...this.currentMonth,
          ...this.getNextMonthRemainder(this.nextMonth, this.currentMonth, day.weekDay)
        ];
      }
    });
  }

  ngOnInit(): void {
    this.getCurrentMonthDays(this.monthData);
  }

  ngOnDestroy(): void {
    // Clean the data
    this.prevMonth = [];
    this.currentMonth = [];
    this.nextMonth = [];
  }
}
