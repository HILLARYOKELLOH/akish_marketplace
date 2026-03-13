import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  slides = [
    {
      badge: 'New Arrivals 2025',
      title: 'Crafted For\nThe Discerning',
      sub: 'Discover premium products curated for those who value quality, design, and lasting excellence.',
      cta: 'Shop Collection',
      ctaLink: '/',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80',
      accent: 'Electronics'
    }
  ];
}
