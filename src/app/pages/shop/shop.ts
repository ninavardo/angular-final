import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CarCard } from '../../components/car-card/car-card';
import { Car } from '../../models/car';
import { CarService } from '../../services/car';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CarCard, FormsModule, NgClass],
  selector: 'app-shop',
  styleUrl: './shop.css',
  templateUrl: './shop.html',
})
export class Shop implements OnInit {
  cars: Car[] = [];
  category = '';
  search = '';
  loading = true;

  constructor(
    private carService: CarService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.category = params['category'] || '';
      this.loadCars();
    });
  }

  loadCars(): void {
    this.loading = true;
    this.carService.getCars(this.category, this.search).subscribe({
      next: (cars) => {
        this.cars = cars;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  setCategory(category: string): void {
    this.router.navigate(['/shop'], {
      queryParams: category ? { category } : {},
    });
  }

  book(car: Car): void {
    this.router.navigate(['/test-drive'], { queryParams: { model: car.slug } });
  }
}
