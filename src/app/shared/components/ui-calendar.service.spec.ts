import { TestBed } from '@angular/core/testing';

import { UiCalendarService } from './ui-calendar/ui-calendar.service';

describe('UiCalendarService', () => {
  let service: UiCalendarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UiCalendarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
