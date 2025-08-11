import { NgClass, NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { Trainer } from '../trainer-types';

@Component({
  selector: 'app-trainer-card',
  templateUrl: './trainer-card.html',
  imports: [Card, NgClass, NgOptimizedImage, Button],
})
export class TrainerCard {
  readonly trainer = input.required<Trainer>();
  readonly addToWishlist = input<boolean>(false);

  scale = input(false);
}
