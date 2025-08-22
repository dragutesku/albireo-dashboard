import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimesheetComponent } from './timesheet.component';
import { TimesheetRoutingModule } from './timesheet-routing.module';
import { FormsModule } from '@angular/forms';



@NgModule({
  imports: [
    FormsModule,
    TimesheetComponent
  ]
})
export class TimesheetModule { }
