export interface Day {
  month: number;
  monthDay: number;
  weekDay: number;
  year: number;
  events?: any[];
}

export interface Event {
  eventTitle: string;
  eventPeriod?: EventPeriod;
  eventDescription: string;
  eventStatus: EventStatus;
}

export interface EventType {
  event: 'Event';
  task: 'Task';
}

export interface EventPeriod {
  startDate: Date;
  endDate: Date;
  startHour?: string;
  endHour?: string;
  timezone?: string;
}

interface EventStatus {
  free: 'Free';
  busy: 'Busy';
}

