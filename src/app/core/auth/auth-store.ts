import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  isTokenRefreshing$ = new BehaviorSubject<boolean>(false);
}
