export interface Player {
  name: string;
  balance: number;
  roundStatus: 'playing' | 'stood' | 'busted';
}
