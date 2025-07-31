import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GetMeResponse, LoginInput, LoginResponse } from './auth-types';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  #http = inject(HttpClient);

  #baseUrl = 'http://localhost:3000/auth';

  getMe() {
    return this.#http.get<GetMeResponse>(`${this.#baseUrl}/me`, {
      withCredentials: true,
    });
  }

  login(input: LoginInput) {
    return this.#http.post<LoginResponse>(`${this.#baseUrl}/login`, input, {
      withCredentials: true,
    });
  }
}
