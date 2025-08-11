import { DatePipe, NgClass } from '@angular/common';
import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { DateTime } from 'luxon';
import { Button } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { combineLatest, map, switchMap } from 'rxjs';
import { TrainerApi } from '../trainer-api';
import { toTrainerSlot } from '../trainer.utils';

@Component({
  selector: 'app-trainer-slot-selector',
  templateUrl: './trainer-slot-selector.html',
  imports: [FormsModule, DatePicker, DatePipe, NgClass, Button],
})
export class TrainerSlotSelector {
  #trainerApi = inject(TrainerApi);

  readonly trainerId = input.required<string>();
  date = signal<Date>(new Date());

  #slots = toSignal(
    combineLatest([toObservable(this.trainerId), toObservable(this.date)]).pipe(
      switchMap(([trainerId, date]) =>
        this.#trainerApi.getTrainerSlots(
          { trainerId },
          { date: DateTime.fromJSDate(date).toISODate()! },
        ),
      ),
      map((response) => toTrainerSlot(response.data)),
    ),
    { initialValue: [] },
  );

  slots = linkedSignal(() => this.#slots());
  selectedSlot = computed(() => this.slots().find((slot) => slot.selected));

  selectSlot(slotId: number) {
    const updatedSlots = this.slots().map((slot) =>
      slot.id === slotId
        ? { ...slot, selected: !slot.selected }
        : { ...slot, selected: false },
    );

    this.slots.set(updatedSlots);
  }
}
