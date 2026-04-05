import { cards, gameBoard, createCard } from "./Game.js";
cards.forEach(c => {
    const el = createCard(c);
    gameBoard.appendChild(el);
});
const bgMusic = document.getElementById("fullTrack");
document.body.addEventListener("click", () => {
    bgMusic === null || bgMusic === void 0 ? void 0 : bgMusic.play();
});
