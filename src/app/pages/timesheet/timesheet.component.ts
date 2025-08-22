import { Component } from '@angular/core';
import { UiCalendarComponent } from '../../shared';

@Component({
    selector: 'app-timesheet',
    templateUrl: './timesheet.component.html',
    styleUrls: ['./timesheet.component.scss'],
    standalone: true,
    imports: [UiCalendarComponent]
})
export class TimesheetComponent {

  constructor() {}



}
