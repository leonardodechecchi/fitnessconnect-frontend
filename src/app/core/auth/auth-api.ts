import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { switchMap, tap } from 'rxjs';
import { AuthStore } from './auth-store';
import {
  GetMeResponse,
  LoginInput,
  LoginResponse,
  LogoutResponse,
  RefreshTokenResponse,
} from './auth-types';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  #http = inject(HttpClient);
  #authStore = inject(AuthStore);

  #baseUrl = 'http://localhost:3000/auth';

  getMe() {
    return this.#http.get<GetMeResponse>(`${this.#baseUrl}/me`);
  }

  login(input: LoginInput) {
    return this.#http
      .post<LoginResponse>(`${this.#baseUrl}/login`, input)
      .pipe(
        switchMap(() =>
          this.getMe().pipe(
            tap((response) => this.#authStore.setCurrentUser(response.data)),
          ),
        ),
      );
  }

  logout() {
    return this.#http.post<LogoutResponse>(`${this.#baseUrl}/logout`, {});
  }

  refreshToken() {
    return this.#http.post<RefreshTokenResponse>(
      `${this.#baseUrl}/refresh`,
      {},
    );
  }
}
