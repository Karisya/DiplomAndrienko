import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'fit-home-page',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  readonly stats = [
    { value: '20+', label: 'Профессиональных инструкторов' },
    { value: '6,000+', label: 'Счастливых клиентов' },
    { value: '12+', label: 'Фитнес-программы' },
  ];

  readonly programs = [
    { title: 'ZUMBA', image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=600&q=80' },
    { title: 'YOGA', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80' },
    { title: 'TRX', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80' },
    { title: 'SOFT FITNESS', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80' },
  ];

  readonly instructors = [
    {
      name: 'Сергей Морозов',
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&q=80',
      tags: ['YOGA', 'HOT STRETCH'],
    },
    {
      name: 'Юлия Краснова',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
      tags: ['SOFT FITNESS'],
    },
    {
      name: 'Михаил Смирнов',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
      tags: ['PUMP', 'TRX'],
    },
    {
      name: 'Марина Ильина',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80',
      tags: ['DEEP STRETCH', 'YOGA'],
    },
  ];
}
