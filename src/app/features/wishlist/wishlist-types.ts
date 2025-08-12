import { components, paths } from '../../shared/api/types';

export type CreateWishlistInput =
  components['schemas']['Create Wishlist Input'];

export type CreateWishlistResponse =
  paths['/wishlists/']['post']['responses']['200']['content']['application/json'];

export type GetWishlistsQuery =
  paths['/wishlists/']['get']['parameters']['query'];

export type GetWishlistsResponse =
  paths['/wishlists/']['get']['responses']['200']['content']['application/json'];

export type CreateWishlistItemInput =
  components['schemas']['Create Wishlist Item Input'];

export type CreateWishlistItemPath =
  paths['/wishlists/{wishlistId}/items']['post']['parameters']['path'];

export type CreateWishlistItemResponse =
  paths['/wishlists/{wishlistId}/items']['post']['responses']['200']['content']['application/json'];
