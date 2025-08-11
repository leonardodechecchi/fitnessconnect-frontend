import { paths } from '../../shared/api/types';

export type Trainer = GetTrainersResponse['data'][number];

export type GetTrainersQuery =
  paths['/trainers/']['get']['parameters']['query'];

export type GetTrainersResponse =
  paths['/trainers/']['get']['responses']['200']['content']['application/json'];

export type GetTrainerPath =
  paths['/trainers/{trainerId}']['get']['parameters']['path'];

export type GetTrainerResponse =
  paths['/trainers/{trainerId}']['get']['responses']['200']['content']['application/json'];

export type GetTrainerSlotsPath =
  paths['/trainers/{trainerId}/slots']['get']['parameters']['path'];

export type GetTrainerSlotsQuery =
  paths['/trainers/{trainerId}/slots']['get']['parameters']['query'];

export type GetTrainerSlotsResponse =
  paths['/trainers/{trainerId}/slots']['get']['responses']['200']['content']['application/json'];

export type TrainerSlot = {
  id: number;
  selected: boolean;
  start: string;
  end: string;
};
