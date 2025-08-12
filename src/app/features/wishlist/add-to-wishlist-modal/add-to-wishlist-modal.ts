import { Component, inject, input, model, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { Divider } from 'primeng/divider';
import { InputText } from 'primeng/inputtext';
import { filter, map, switchMap } from 'rxjs';
import { WishlistApi } from '../wishlist-api';

@Component({
  selector: 'app-add-to-wishlist-modal',
  templateUrl: './add-to-wishlist-modal.html',
  imports: [Dialog, Button, Divider, InputText, ReactiveFormsModule],
})
export class AddToWishlistModal {
  #wishlistApi = inject(WishlistApi);

  readonly visible = model<boolean>(false);
  readonly trainerId = input.required<string>();

  isCreatingNew = signal<boolean>(false);
  wishlistName = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  wishlists = toSignal(
    toObservable(this.visible).pipe(
      filter((isVisible) => isVisible),
      switchMap(() =>
        this.#wishlistApi.getWishlists({ page: '1', limit: '10' }),
      ),
      map((response) => response.data),
    ),
  );

  toggleCreateNew() {
    this.wishlistName.reset();
    this.isCreatingNew.update((current) => !current);
  }

  createWishlist() {
    this.#wishlistApi
      .createWishlist({
        name: this.wishlistName.getRawValue(),
        trainerId: this.trainerId(),
      })
      .subscribe(() => this.visible.set(false));
  }

  addToWishlist(wishlistId: string) {
    this.#wishlistApi
      .createWishlistItem({ wishlistId }, { trainerId: this.trainerId() })
      .subscribe(() => this.visible.set(false));
  }
}
