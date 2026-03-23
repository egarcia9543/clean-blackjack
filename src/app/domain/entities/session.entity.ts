import { Player } from './player.entity';

export interface Session {
  id: string;
  players?: Player[];
}

export enum SessionStatus {
  WAITING = 'waiting',
  IN_PROGRESS = 'in_progress',
  FINISHED = 'finished',
}
