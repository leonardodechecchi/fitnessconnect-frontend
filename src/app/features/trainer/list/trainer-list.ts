import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Paginator, PaginatorState } from 'primeng/paginator';
import { combineLatest, switchMap } from 'rxjs';
import { TrainerCard } from '../card/trainer-card';
import { TrainerApi } from '../trainer-api';

@Component({
  selector: 'app-trainer-list',
  templateUrl: './trainer-list.html',
  imports: [Paginator, TrainerCard, RouterLink],
})
export class TrainerList {
  #trainerApi = inject(TrainerApi);

  #page = signal(1);
  #limit = signal(9);

  paginatedTrainers = toSignal(
    combineLatest([toObservable(this.#page), toObservable(this.#limit)]).pipe(
      switchMap(([page, limit]) =>
        this.#trainerApi.getTrainers({
          page: page.toString(),
          limit: limit.toString(),
        }),
      ),
    ),
  );

  fetchTrainers(event: PaginatorState) {
    const page = (event.page ?? 0) + 1;
    const limit = event.rows ?? 9;

    this.#page.set(page);
    this.#limit.set(limit);
  }
}
