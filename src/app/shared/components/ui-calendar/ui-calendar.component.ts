import { Component, OnInit, OnDestroy } from '@angular/core';
import { Day, Event } from '../../models/calendar';
import { Observable, Subject, Subscription } from 'rxjs';
import { UiCalendarService } from './ui-calendar.service';
import { CommonModule } from '@angular/common';
import { UiCalendarMonthComponent } from './ui-calendar-month/ui-calendar-month.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
    selector: 'app-ui-calendar',
    templateUrl: './ui-calendar.component.html',
    styleUrls: ['./ui-calendar.component.scss'],
    standalone: true,
    imports: [CommonModule, UiCalendarMonthComponent, MatSlideToggleModule]
})
export class UiCalendarComponent implements OnInit, OnDestroy {
  private eventDataSubscription: Subscription = new Subscription();
  months: any = {
    0: 'January',
    1: 'February',
    2: 'March',
    3: 'April',
    4: 'May',
    5: 'June',
    6: 'July',
    7: 'August',
    8: 'September',
    9: 'October',
    10: 'November',
    11: 'December'
  };

  days: readonly string[] = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
  ];


  // Get current date
  date = new Date();
  currentYear: number = Number(this.date.getFullYear()) ?? 0;
  currentMonth: number = Number(this.date.getMonth() + 1) ?? 0; // months are zero based
  dayInMonth: number = Number(this.date.getDate()) ?? 0;

  // Currently selected year and month
  monthInView: number = this.currentMonth;
  yearInView: number = this.currentYear;

  // Calculate days, generate array & get weekday
  daysInCurrentMonth: number = Number(new Date(this.currentYear, this.currentMonth, 0).getDate()) ?? 0;
  daysInMonth: number[] = Array.from({ length: this.daysInCurrentMonth }, (_, i) => i + 1);
  isWeekDay = !!this.days.filter(day => day.localeCompare(this.days[5]) && day.localeCompare(this.days[6]));

  // Store Year data
  calendarData: Day[] = [];
  yearsSelected = new Set<number>();


  constructor(private uiCalendarService: UiCalendarService) {}

  checkIfYearIsPresent(yearSelected: Set<number>): void  {
    if (this.yearsSelected.has(this.currentYear)) return;

    this.yearsSelected.add(this.currentYear);
  }

  increment({ month, year }: { month: boolean, year: boolean }) {
    // Increment Month data
    if (month) {
      if (this.currentMonth < 12) {
        this.currentMonth++;
      } else {
        this.currentMonth = 1;
        this.currentYear++;


      if (this.yearsSelected.has(this.currentYear)) return;

      this.yearsSelected.add(this.currentYear);


        this.calendarData = [
          ...this.calendarData,
          ...this.uiCalendarService.generateCalendarDays(this.currentYear, { lastYear: false, nextYear: true })
        ];
      }
    }

    // Increment year data
    if (year) {
      this.currentYear++;

      if (this.yearsSelected.has(this.currentYear)) return;

      this.yearsSelected.add(this.currentYear);

      this.calendarData = [
        ...this.calendarData,
        ...this.uiCalendarService.generateCalendarDays(this.currentYear, { lastYear: false, nextYear: true })
      ];
    }
  }

  decrement({ month, year }: { month: boolean, year: boolean }) {
    // Decrement month data
    if (month) {
      if (this.currentMonth > 1) {
        this.currentMonth--;
      } else {
        this.currentMonth = 12;
        this.currentYear--;

        if(this.yearsSelected.has(this.currentYear)) return;

        this.yearsSelected.add(this.currentYear);

        this.calendarData = [
          ...this.calendarData,
          ...this.uiCalendarService.generateCalendarDays(this.currentYear, { lastYear: true, nextYear: false })
        ];

      }
    }

    // Decrement year
    if (year) {
      this.currentYear--;

      if(this.yearsSelected.has(this.currentYear)) return;

      this.yearsSelected.add(this.currentYear);

      this.calendarData = [
        ...this.calendarData,
        ...this.uiCalendarService.generateCalendarDays(this.currentYear, { lastYear: true, nextYear: false })
      ];
    }
  }

  ngOnInit(): void {
    // Generate current year data
    this.yearsSelected.add(this.currentYear);
    this.calendarData = [
      ...this.calendarData,
      ...this.uiCalendarService.generateCalendarDays(this.currentYear, { lastYear: false, nextYear: false })
    ];

    // Handle event data from modal
    this.eventDataSubscription = this.uiCalendarService.getEventData$().subscribe(eventData => {
      const { eventPeriod } = eventData;
      const { startPeriod, endPeriod } = eventPeriod;

      const startDate = new Date(startPeriod.year, startPeriod.month - 1, startPeriod.day);
      const endDate = new Date(endPeriod.year, endPeriod.month - 1, endPeriod.day);
      let tempItem: any = [];

      // Filter the array based on the date range
      this.calendarData.forEach(item => {
        const currentDate = new Date(item.year, item.month - 1, item.monthDay); // Subtract 1 from month to align with JavaScript Date object

        if (currentDate >= startDate && currentDate <= endDate) {
          item.events = [item.events, eventData];
          tempItem = [...tempItem, item];
        }
      });

      this.calendarData = [...this.calendarData, tempItem];
      console.log(this.calendarData)
    })
  }

  ngOnDestroy(): void {
    this.calendarData = [];
    this.eventDataSubscription.unsubscribe();
  }
}
