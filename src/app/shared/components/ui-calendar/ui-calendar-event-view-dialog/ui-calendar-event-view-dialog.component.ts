import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

interface DialogData {
  eventTitle: string;
  eventDescription: string;
  eventStatus: string;
}

@Component({
    selector: 'app-ui-calendar-event-view-dialog',
    templateUrl: './ui-calendar-event-view-dialog.component.html',
    styleUrls: ['./ui-calendar-event-view-dialog.component.scss'],
    standalone: true,
    imports: [MatButtonModule, MatDialogModule]
})
export class UiCalendarEventViewDialogComponent implements OnInit {


  constructor(
    private dialogRef: MatDialogRef<UiCalendarEventViewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {}

  close(): void {
    this.dialogRef.close();
  }

  ngOnInit(): void {
      
  }
}
