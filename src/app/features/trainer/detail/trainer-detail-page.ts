import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Card } from 'primeng/card';
import { map, switchMap } from 'rxjs';
import { BackNavBar } from '../../../core/layout/back-nav-bar/back-nav-bar';
import { TrainerCard } from '../card/trainer-card';
import { TrainerSlotSelector } from '../slot-selector/trainer-slot-selector';
import { TrainerApi } from '../trainer-api';

@Component({
  selector: 'app-trainer-detail-page',
  templateUrl: './trainer-detail-page.html',
  imports: [TrainerCard, Card, TrainerSlotSelector, BackNavBar],
})
export class TrainerDetailPage {
  #trainerApi = inject(TrainerApi);

  readonly trainerId = input.required<string>();

  trainer = toSignal(
    toObservable(this.trainerId).pipe(
      switchMap((trainerId) => this.#trainerApi.getTrainer({ trainerId })),
      map((response) => response.data),
    ),
  );
}
