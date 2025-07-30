import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { Divider } from 'primeng/divider';
import { InputText } from 'primeng/inputtext';
import { finalize } from 'rxjs';
import { AuthApi } from '../auth-api';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.html',
  imports: [ReactiveFormsModule, Card, InputText, Button, Divider],
})
export class LoginPage {
  #authApi = inject(AuthApi);
  #router = inject(Router);

  isLoading = signal(false);

  loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  performLogin() {
    this.isLoading.set(true);

    this.#authApi
      .login(this.loginForm.getRawValue())
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe(() => this.#router.navigate(['/trainers']));
  }
}
