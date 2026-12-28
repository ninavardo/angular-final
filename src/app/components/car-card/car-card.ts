import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Car } from '../../models/car';
import { MilesPipe } from '../../pipes/miles-pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, CurrencyPipe, UpperCasePipe, MilesPipe],
  selector: 'app-car-card',
  styleUrl: './car-card.css',
  templateUrl: './car-card.html',
})
export class CarCard {
  @Input() car!: Car;
  @Output() selected = new EventEmitter<Car>();

  pick(): void {
    this.selected.emit(this.car);
  }
}
