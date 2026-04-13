import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

export interface TrainerCard {
  name: string;
  experience: string;
  avatar: string;
  spec1: string;
  spec2: string;
  bio: string;
}

@Component({
  selector: 'fit-trainers-page',
  standalone: true,
  imports: [RouterLink, FormsModule, NgFor, NgIf],
  templateUrl: './trainers-page.component.html',
  styleUrl: './trainers-page.component.scss',
})
export class TrainersPageComponent {
  query = '';

  readonly trainers: TrainerCard[] = [
    {
      name: 'Сергей Морозов',
      experience: '8+ лет опыта',
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&q=80',
      spec1: 'YOGA',
      spec2: '',
      bio: 'Сертифицированный инструктор hatha и vinyasa.',
    },
    {
      name: 'Юлия Краснова',
      experience: '6+ лет опыта',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
      spec1: 'SOFT FITNESS',
      spec2: 'PILATES STUDIO',
      bio: 'Акцент на мягкой мобилизации и осанке.',
    },
    {
      name: 'Михаил Смирнов',
      experience: '10+ лет опыта',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
      spec1: 'PUMP',
      spec2: 'TRX',
      bio: 'Подготовка к силовым дисциплинам и функционалу.',
    },
    {
      name: 'Марина Ильина',
      experience: '5+ лет опыта',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80',
      spec1: 'DEEP STRETCH',
      spec2: 'YOGA',
      bio: 'Работа с гибкостью и восстановлением.',
    },
    {
      name: 'Анна Волкова',
      experience: '7+ лет опыта',
      avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=600&q=80',
      spec1: 'ZUMBA',
      spec2: '',
      bio: 'Энергичные танцевальные программы.',
    },
    {
      name: 'Дмитрий Ковалёв',
      experience: '9+ лет опыта',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
      spec1: 'HIIT',
      spec2: 'CLASSIC',
      bio: 'Интервальные форматы и кардио-развитие.',
    },
    {
      name: 'Екатерина Соколова',
      experience: '4+ года опыта',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80',
      spec1: 'PILATES STUDIO',
      spec2: 'SOFT FITNESS',
      bio: 'Контрольное движение и проприоцепция.',
    },
  ];

  filtered(): TrainerCard[] {
    const q = this.query.trim().toLowerCase();
    if (!q) {
      return this.trainers;
    }
    return this.trainers.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.spec1.toLowerCase().includes(q) ||
        (t.spec2 && t.spec2.toLowerCase().includes(q)) ||
        t.bio.toLowerCase().includes(q),
    );
  }
}
