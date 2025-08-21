import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { GetMeResponse } from './auth-types';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  isTokenRefreshing$ = new BehaviorSubject<boolean>(false);

  #isTokenRefreshing = signal<boolean>(false);
  #currentUser = signal<GetMeResponse['data'] | null>(null);

  isTokenRefreshing = this.#isTokenRefreshing.asReadonly();
  currentUser = this.#currentUser.asReadonly();

  setTokenRefreshing(isRefreshing: boolean) {
    this.#isTokenRefreshing.set(isRefreshing);
  }

  setCurrentUser(user: GetMeResponse['data']) {
    this.#currentUser.set(user);
  }
}
