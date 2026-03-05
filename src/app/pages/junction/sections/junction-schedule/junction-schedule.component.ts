import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface TrainSchedule {
  time: string;
  train: string;
  destination: string;
}

@Component({
  selector: 'app-junction-schedule',
  imports: [FadeInDirective],
  templateUrl: './junction-schedule.component.html',
  styleUrl: './junction-schedule.component.scss'
})
export class JunctionScheduleComponent {
  schedules: TrainSchedule[] = [
    { time: '06:05 AM', train: 'Podi Menike', destination: 'To Badulla' },
    { time: '08:40 AM', train: 'Udarata Menike', destination: 'To Badulla' },
    { time: '10:45 AM', train: 'Kandy Express', destination: 'To Kandy' },
    { time: '03:35 PM', train: 'Night Mail', destination: 'To Badulla' }
  ];
}