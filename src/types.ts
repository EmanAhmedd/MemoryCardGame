export type CardStatus = 'hidden' | 'flipped' | 'matched';

export interface ICard {
  id: string;
  status: CardStatus;
  imageSrc: string;
}
