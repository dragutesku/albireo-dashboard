import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { EventType } from 'src/app/shared/models/calendar';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

interface DialogData {
  id: number;
  description: string;
}

@Component({
    selector: 'app-ui-calendar-event-dialog',
    templateUrl: './ui-calendar-event-dialog.component.html',
    styleUrls: ['./ui-calendar-event-dialog.component.scss'],
    standalone: true,
    imports: [
      ReactiveFormsModule,
      MatButtonModule,
      MatInputModule,
      MatFormFieldModule,
      MatSelectModule,
      MatDatepickerModule,
      MatNativeDateModule,
      MatDialogModule
    ]
})
  export class UiCalendarEventDialogComponent implements OnInit {
  form!: FormGroup;
  description: string;

  eventStatus = [
    {value: 'busy', viewValue: 'Busy'},
    {value: 'free', viewValue: 'Free'},
  ]

  constructor(
    private formBuilder: FormBuilder,
    private dialogRef: MatDialogRef<UiCalendarEventDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData) {
    this.description = data.description
  }

  save() {
    if (this.form.valid) {
      const {
        eventDescription,
        eventPeriod,
        eventStatus,
        eventTitle,
      } = this.form.value;

      const { eventEndDate, eventStartDate } = eventPeriod;

      let constructedFromData = {
        eventTitle,
        eventDescription,
        eventPeriod: {
          startPeriod: {
            year: Number(eventStartDate.getFullYear()),
            month: Number(eventStartDate.getMonth() + 1),
            day: Number(eventStartDate.getDate()),
          },
          endPeriod: {
            year: Number(eventEndDate.getFullYear()),
            month: Number(eventEndDate.getMonth() + 1),
            day: Number(eventEndDate.getDate()),
          }
        },
        eventStatus,
      }

      this.dialogRef.close(constructedFromData);
    }

    return;
  }

  close() {
    this.dialogRef.close(null);
  }

  ngOnInit(): void {
    let eventForm: IForm<EventForm> = {
      eventTitle: [null, [Validators.required,]],
      eventDescription: [null, []],
      eventPeriod: this.formBuilder.group({
        eventStartDate: [null, []],
        eventEndDate: [null, []],
      }),
      eventStatus: ['busy', []]
    }

    this.form = this.formBuilder.group(eventForm);
  }
}

// https://stackoverflow.com/questions/71848333/how-to-create-a-formgroup-using-an-interface-in-angular
export type IForm<T> = {
  [K in keyof T]?: any;
}

interface EventForm {
  eventTitle: string | null;
  eventDescription: string | null;
  eventPeriod: EventPeriod,
  eventStatus: string
}

interface EventPeriod {
  eventStartDate: Date | null;
  eventEndDate: Date | null;
}
