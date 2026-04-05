import { cards, gameBoard, createCard } from "./Game.js";

cards.forEach(c => {
  const el = createCard(c);
  gameBoard.appendChild(el);
});

const bgMusic = document.getElementById("fullTrack") as HTMLAudioElement;

document.body.addEventListener("click", () => {
  bgMusic?.play();
});
