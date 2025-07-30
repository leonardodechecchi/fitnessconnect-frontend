import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TrainerApi {
  #http = inject(TrainerApi);

  #baseUrl = `http://localhost:3000/trainers`;
}
