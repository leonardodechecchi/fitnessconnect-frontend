import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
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

  #baseUrl = 'http://localhost:3000/auth';

  getMe() {
    return this.#http.get<GetMeResponse>(`${this.#baseUrl}/me`);
  }

  login(input: LoginInput) {
    return this.#http.post<LoginResponse>(`${this.#baseUrl}/login`, input);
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
