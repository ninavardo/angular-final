import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [DatePipe],
  selector: 'app-story-card',
  styleUrl: './story-card.css',
  templateUrl: './story-card.html',
})
export class StoryCard {
  @Input() title = '';
  @Input() text = '';
  @Input() image = '';
  @Input() date = '';
}
