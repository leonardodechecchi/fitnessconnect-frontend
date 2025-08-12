import { NgClass, NgOptimizedImage } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { AddToWishlistModal } from '../../wishlist/add-to-wishlist-modal/add-to-wishlist-modal';
import { Trainer } from '../trainer-types';

@Component({
  selector: 'app-trainer-card',
  templateUrl: './trainer-card.html',
  imports: [Card, NgClass, NgOptimizedImage, Button, AddToWishlistModal],
})
export class TrainerCard {
  readonly trainer = input.required<Trainer>();
  addToWishlist = input<boolean>(false);
  scale = input(false);

  visible = signal(false);

  toggleDialog() {
    this.visible.update((visible) => !visible);
  }
}
