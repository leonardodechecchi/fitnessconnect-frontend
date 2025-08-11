import { GetTrainerSlotsResponse, TrainerSlot } from './trainer-types';

export const toTrainerSlot = (slots: GetTrainerSlotsResponse['data']) => {
  return slots.map<TrainerSlot>((slot, index) => ({
    id: index,
    selected: false,
    start: slot.start,
    end: slot.end,
  }));
};
