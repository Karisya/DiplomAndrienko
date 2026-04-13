import { NgFor, NgIf, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

interface DayCol {
  key: string;
  date: string;
  weekday: string;
}

interface SessionCell {
  title: string;
  trainer: string;
  start: string;
  end: string;
  color: string;
  type: string;
}

@Component({
  selector: 'fit-schedule-page',
  standalone: true,
  imports: [NgFor, NgIf, NgStyle],
  templateUrl: './schedule-page.component.html',
  styleUrl: './schedule-page.component.scss',
})
export class SchedulePageComponent {
  readonly hours = Array.from({ length: 13 }, (_, i) => i + 9);

  readonly days: DayCol[] = [
    { key: 'mon', date: '16.03', weekday: 'пн' },
    { key: 'tue', date: '17.03', weekday: 'вт' },
    { key: 'wed', date: '18.03', weekday: 'ср' },
    { key: 'thu', date: '19.03', weekday: 'чт' },
    { key: 'fri', date: '20.03', weekday: 'пт' },
    { key: 'sat', date: '21.03', weekday: 'сб' },
    { key: 'sun', date: '22.03', weekday: 'вс' },
  ];

  readonly filters: { label: string; dot: string; type: string }[] = [
    { label: 'Все', dot: '#4fd1c5', type: 'all' },
    { label: 'PILATES STUDIO', dot: '#805ad5', type: 'pilates' },
    { label: 'YOGA', dot: '#48bb78', type: 'yoga' },
    { label: 'PUMP', dot: '#f56565', type: 'pump' },
    { label: 'HIIT', dot: '#ed8936', type: 'hiit' },
    { label: 'TRX', dot: '#4299e1', type: 'trx' },
    { label: 'DEEP STRETCH', dot: '#9f7aea', type: 'stretch' },
    { label: 'SOFT FITNESS', dot: '#38b2ac', type: 'soft' },
  ];

  activeType = 'all';

  private readonly cells: Record<string, SessionCell | null> = {
    'mon-9': {
      title: 'YOGA',
      trainer: 'Сергей Морозов',
      start: '09:00',
      end: '09:50',
      color: '#e8f5e9',
      type: 'yoga',
    },
    'wed-9': {
      title: 'YOGA',
      trainer: 'Сергей Морозов',
      start: '09:00',
      end: '09:50',
      color: '#e8f5e9',
      type: 'yoga',
    },
    'fri-9': {
      title: 'YOGA',
      trainer: 'Сергей Морозов',
      start: '09:00',
      end: '09:50',
      color: '#e8f5e9',
      type: 'yoga',
    },
    'sat-15': {
      title: 'YOGA',
      trainer: 'Сергей Морозов',
      start: '15:00',
      end: '15:50',
      color: '#e8f5e9',
      type: 'yoga',
    },
    'sun-16': {
      title: 'YOGA',
      trainer: 'Сергей Морозов',
      start: '16:00',
      end: '16:50',
      color: '#e8f5e9',
      type: 'yoga',
    },
    'mon-21': {
      title: 'DEEP STRETCH',
      trainer: 'Марина Ильина',
      start: '21:00',
      end: '21:50',
      color: '#ede7f6',
      type: 'stretch',
    },
    'wed-21': {
      title: 'DEEP STRETCH',
      trainer: 'Марина Ильина',
      start: '21:00',
      end: '21:50',
      color: '#ede7f6',
      type: 'stretch',
    },
    'fri-21': {
      title: 'DEEP STRETCH',
      trainer: 'Марина Ильина',
      start: '21:00',
      end: '21:50',
      color: '#ede7f6',
      type: 'stretch',
    },
  };

  setFilter(type: string): void {
    this.activeType = type;
  }

  cell(day: DayCol, hour: number): SessionCell | null {
    const raw = this.cells[`${day.key}-${hour}`] ?? null;
    if (!raw) {
      return null;
    }
    if (this.activeType === 'all' || raw.type === this.activeType) {
      return raw;
    }
    return null;
  }
}
