import { NgClass, NgOptimizedImage } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { AuthStore } from '../../../core/auth/auth-store';
import { ChatApi } from '../../chat/chat-api';
import { AddToWishlistModal } from '../../wishlist/add-to-wishlist-modal/add-to-wishlist-modal';
import { Trainer } from '../trainer-types';

@Component({
  selector: 'app-trainer-card',
  templateUrl: './trainer-card.html',
  imports: [Card, NgClass, NgOptimizedImage, Button, AddToWishlistModal],
})
export class TrainerCard {
  #chatApi = inject(ChatApi);
  #authStore = inject(AuthStore);
  #router = inject(Router);

  readonly trainer = input.required<Trainer>();

  addToWishlist = input<boolean>(false);
  scale = input<boolean>(false);
  contactTrainer = input<boolean>(false);

  visible = signal(false);

  toggleDialog() {
    this.visible.update((visible) => !visible);
  }

  createTrainerChat() {
    this.#chatApi
      .createChat({
        memberIds: [this.trainer().user.id, this.#authStore.currentUser()!.id],
      })
      .subscribe((response) =>
        this.#router.navigate(['/chats', response.data.id]),
      );
  }
}
