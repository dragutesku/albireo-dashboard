import { Injectable } from '@angular/core';
import { Day, Event } from '../../models/calendar';
import { Subject } from 'rxjs';
// import { Moon } from 'lunarphase-js';

/**
 1 ianuarie, 2 ianuarie — Anul Nou
24 ianuarie — Ziua Unirii Principatelor Române
14 - 17 aprilie — Paște ortodox 2023
1 mai — Ziua Muncii
1 iunie — Ziua Copilului
4 iunie (duminică) - Rusalii, 5 iunie (luni) — A doua zi de Rusalii
15 august — Adormirea Maicii Domnului
30 noiembrie — Sfântul Andrei
1 decembrie — Ziua Națională a României
25 decembrie, 26 decembrie — Crăciunul

ISSUES WITH THE FAKING EASTER
Calculate the moon cycles then the echinoctiu

Echinoctiul de Primvara
21 Martie in calendarul Iulian
3 Aprilie in calendarul Gregorian
*/

interface yearRange {
  lastYear: boolean;
  nextYear: boolean;
}
@Injectable({
  providedIn: 'root'
})
export class UiCalendarService {

  private eventData$: Subject<any> = new Subject<any>();

  romanian = {
    1: { 1: {}, 2: {}, 24: {} }
  }

  handleEventData$(data: any) {
    this.eventData$.next(data);
  }

  getEventData$() {
    return this.eventData$;
  }

  handleNationalEvents(year: number, month: number, day: number) {
    // console.log(
    //   `MOON MOON : ${year} ${month} ${day} ${Moon.lunarPhase(
    //     new Date(year, month - 1, day)
    //   )}`
    // );

    const nationalEvent = {
      eventTitle: 'ROMANIA LA PUTERE',
      eventTime: '',
      eventDescription: '',
      eventStatus: '',
    }

    return [];
  }


/**
 *
 * @param year
 */
  generateCalendarDays(year: number, range: yearRange): Day[] {
    const { lastYear, nextYear } = range;

    let yearDataArray: Day[] = [];

    if (lastYear) {
      for (let i = 1; i <= 12; i++) {
        yearDataArray = [
          ...yearDataArray,
          ...this.handleDaysInMonth(year - 1, i),
        ];
      }
    }

    if (!lastYear && !nextYear) {
      for (let i = 1; i <= 12; i++) {
        yearDataArray = [
          ...yearDataArray,
          ...this.handleDaysInMonth(year - 1, i),
          ...this.handleDaysInMonth(year, i),
          ...this.handleDaysInMonth(year + 1, i)
        ];
      }
    }

    if (nextYear) {
      for (let i = 1; i <= 12; i++) {
        yearDataArray = [
          ...yearDataArray,
          ...this.handleDaysInMonth(year + 1, i)
        ];
      }
    }

    return yearDataArray;
  }

  /**
 *
 * @param year
 * @param month
 * @returns Day
 */
  handleDaysInMonth(year: number, month: number): Day[] {
    const daysArray = Array.from({ length: new Date(year, month, 0).getDate() }, (_, i) => i + 1);
    const dayData = {
      month,
      monthDay: 0,
      weekDay: 0,
      year,
      events: [],
    };

    const generateDaysInYear = daysArray.map((day: number) => {

      return {
        ...dayData,
        monthDay: day,
        weekDay: new Date(year, month - 1, day).getDay(),
        events: [...this.handleNationalEvents(year, month, day)],
      };

    });

    // console.log(generateDaysInYear);

    return generateDaysInYear;
  };
}
