import { NgClass, NgFor, NgIf, NgStyle } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserStore } from '../../core/user.store';

interface VisitRow {
  date: string;
  workout: string;
  trainer: string;
  color: string;
}

interface VisitGroup {
  month: string;
  rows: VisitRow[];
}

@Component({
  selector: 'fit-cabinet-page',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, NgFor, NgIf, NgClass, NgStyle],
  templateUrl: './cabinet-page.component.html',
  styleUrl: './cabinet-page.component.scss',
})
export class CabinetPageComponent {
  private readonly fb = inject(FormBuilder);
  readonly userStore = inject(UserStore);

  editing = false;
  membershipActive = true;

  readonly profileForm = this.fb.nonNullable.group({
    birthDate: ['1992-04-12'],
    phone: ['+375 (29) 555-66-77'],
    email: ['client@example.com', [Validators.required, Validators.email]],
  });

  readonly upcoming = {
    title: 'SOFT FITNESS',
    when: '21/03 17.00-17.50',
    trainer: 'Юлия Краснова',
    countdown: 'До начала 2 часа 35 минут',
  };

  readonly history: VisitGroup[] = [
    {
      month: 'Март 2024',
      rows: [
        {
          date: '18.03 19:00',
          workout: 'YOGA',
          trainer: 'Сергей Морозов',
          color: '#48bb78',
        },
        {
          date: '15.03 18:00',
          workout: 'HIIT',
          trainer: 'Дмитрий Ковалёв',
          color: '#ed8936',
        },
      ],
    },
    {
      month: 'Февраль 2024',
      rows: [
        {
          date: '28.02 10:00',
          workout: 'SOFT FITNESS',
          trainer: 'Юлия Краснова',
          color: '#38b2ac',
        },
      ],
    },
  ];

  toggleEdit(): void {
    this.editing = !this.editing;
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.editing = false;
  }
}
