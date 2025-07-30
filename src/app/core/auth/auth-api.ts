import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoginInput, LoginResponse } from './auth-types';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  #http = inject(HttpClient);

  #baseUrl = 'http://localhost:3000/auth';

  login(input: LoginInput) {
    return this.#http.post<LoginResponse>(`${this.#baseUrl}/login`, input);
  }
}
