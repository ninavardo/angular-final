import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SpecList } from '../../components/spec-list/spec-list';
import { Car } from '../../models/car';
import { MilesPipe } from '../../pipes/miles-pipe';
import { CarService } from '../../services/car';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [SpecList, RouterLink, CurrencyPipe, UpperCasePipe, MilesPipe],
  selector: 'app-model-detail',
  styleUrl: './model-detail.css',
  templateUrl: './model-detail.html',
})
export class ModelDetail implements OnInit {
  car: Car | null = null;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private carService: CarService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') || '';
      this.carService.getCar(slug).subscribe({
        next: (car) => {
          this.car = car;
          this.error = '';
        },
        error: () => {
          this.car = null;
          this.error = 'This model was not found.';
        },
      });
    });
  }

  book(): void {
    if (!this.car) {
      return;
    }
    this.router.navigate(['/test-drive'], { queryParams: { model: this.car.slug } });
  }
}
