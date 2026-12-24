import { KeyValuePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CarSpecs } from '../../models/car';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [KeyValuePipe],
  selector: 'app-spec-list',
  styleUrl: './spec-list.css',
  templateUrl: './spec-list.html',
})
export class SpecList {
  @Input() specs!: CarSpecs;
  @Input() title = 'Specifications';
}
