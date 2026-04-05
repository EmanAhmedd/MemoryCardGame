import { ICard, CardStatus } from "./types.js";

export class GameCard implements ICard {
  id: string;
  status: CardStatus;
  imageSrc: string;

  constructor(id: string, imageSrc: string ) {
    this.id = id;
    this.status = 'hidden';
    this.imageSrc = imageSrc;
  }
}
