import { NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CarCard } from '../../components/car-card/car-card';
import { StoryCard } from '../../components/story-card/story-card';
import { Car } from '../../models/car';
import { CarService } from '../../services/car';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, NgStyle, CarCard, StoryCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  cars: Car[] = [];
  featured: Car | null = null;
  stories = [
    {
      title: 'First long trip',
      text: 'We drove the Air X from the city to the coast and only stopped once to charge.',
      image: '/images/story1.jpg',
      date: '2026-03-12',
    },
    {
      title: 'Night charging',
      text: 'Home charging made the weekly routine easier than going to a gas station.',
      image: '/images/charging.jpg',
      date: '2026-05-02',
    },
    {
      title: 'Family upgrade',
      text: 'Gravity 9 gave us more space and the kids actually like the quiet cabin.',
      image: '/images/story4.jpg',
      date: '2026-08-19',
    },
  ];

  constructor(
    private carService: CarService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.carService.getCars().subscribe({
      next: (cars) => {
        this.cars = cars;
        this.featured = cars.find((car) => car.slug === 'air-x') || cars[0] || null;
      },
    });
  }

  book(car: Car): void {
    this.router.navigate(['/test-drive'], { queryParams: { model: car.slug } });
  }
}
