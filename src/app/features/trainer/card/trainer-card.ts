import { NgClass, NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { Card } from 'primeng/card';
import { Trainer } from '../trainer-types';

@Component({
  selector: 'app-trainer-card',
  templateUrl: './trainer-card.html',
  imports: [Card, NgClass, NgOptimizedImage],
})
export class TrainerCard {
  readonly trainer = input.required<Trainer>();

  scale = input(false);
}
