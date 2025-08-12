import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  CreateWishlistInput,
  CreateWishlistItemInput,
  CreateWishlistItemPath,
  CreateWishlistItemResponse,
  CreateWishlistResponse,
  GetWishlistsQuery,
  GetWishlistsResponse,
} from './wishlist-types';

@Injectable({ providedIn: 'root' })
export class WishlistApi {
  #http = inject(HttpClient);

  #baseUrl = `http://localhost:3000/wishlists`;

  createWishlist(input: CreateWishlistInput) {
    return this.#http.post<CreateWishlistResponse>(this.#baseUrl, input);
  }

  getWishlists(query: GetWishlistsQuery) {
    return this.#http.get<GetWishlistsResponse>(this.#baseUrl, {
      params: query,
    });
  }

  createWishlistItem(
    path: CreateWishlistItemPath,
    input: CreateWishlistItemInput,
  ) {
    return this.#http.post<CreateWishlistItemResponse>(
      `${this.#baseUrl}/${path.wishlistId}/items`,
      input,
    );
  }
}
