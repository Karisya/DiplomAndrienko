import { NgClass, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type ServiceCategory = 'all' | 'strength' | 'dance' | 'mind';

interface ServiceItem {
  title: string;
  description: string;
  image: string;
  category: Exclude<ServiceCategory, 'all'>;
}

@Component({
  selector: 'fit-services-page',
  standalone: true,
  imports: [RouterLink, NgFor, NgClass],
  templateUrl: './services-page.component.html',
  styleUrl: './services-page.component.scss',
})
export class ServicesPageComponent {
  active: ServiceCategory = 'all';

  readonly filters: { id: ServiceCategory; label: string }[] = [
    { id: 'all', label: 'Все' },
    { id: 'strength', label: 'Силовые и функциональные' },
    { id: 'dance', label: 'Танцевальные и кардио' },
    { id: 'mind', label: 'Mind body' },
  ];

  readonly services: ServiceItem[] = [
    {
      title: 'PUMP',
      description: 'Силовая аэробика со штангой для всего тела.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
      category: 'strength',
    },
    {
      title: 'HIIT',
      description: 'Интервальная нагрузка для выносливости и метаболизма.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
      category: 'dance',
    },
    {
      title: 'ZUMBA',
      description: 'Танцевальный кардио-микс с латиноамериканскими ритмами.',
      image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=600&q=80',
      category: 'dance',
    },
    {
      title: 'YOGA',
      description: 'Статика, дыхание и баланс для спокойного фокуса.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
      category: 'mind',
    },
    {
      title: 'TRX',
      description: 'Функциональные петли для кора и стабилизации.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
      category: 'strength',
    },
    {
      title: 'SOFT FITNESS',
      description: 'Мягкая нагрузка без прыжков — подходит для восстановления.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
      category: 'mind',
    },
    {
      title: 'PILATES STUDIO',
      description: 'Контроль движений и глубокие мышцы корпуса.',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80',
      category: 'mind',
    },
    {
      title: 'STEP TO BEGIN',
      description: 'Степ-платформа для координации и выносливости.',
      image: 'https://images.unsplash.com/photo-1434596922112-19c563067271?w=600&q=80',
      category: 'dance',
    },
    {
      title: 'CLASSIC',
      description: 'Классическая аэробика средней интенсивности.',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80',
      category: 'dance',
    },
    {
      title: 'L.A.B.',
      description: 'Локальная работа с мышцами ягодиц и бедер.',
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
      category: 'strength',
    },
    {
      title: 'DEEP STRETCH',
      description: 'Глубокая растяжка после недели офисной работы.',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
      category: 'mind',
    },
    {
      title: 'STRETCH&GO',
      description: 'Короткий формат мобилизации суставов.',
      image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=600&q=80',
      category: 'mind',
    },
  ];

  setFilter(id: ServiceCategory): void {
    this.active = id;
  }

  visible(): ServiceItem[] {
    if (this.active === 'all') {
      return this.services;
    }
    return this.services.filter((s) => s.category === this.active);
  }
}
