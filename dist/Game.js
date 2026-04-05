function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
const totalPairs = 10;
let matchedPairs = 0;
const baseArray = Array.from({ length: totalPairs }, (_, i) => i)
    .flatMap(num => [num, num]);
const shuffled = shuffleArray(baseArray);
export const cards = shuffled.map((num, index) => ({
    id: (index + 1).toString(),
    status: "hidden",
    imageSrc: `assets/images/${num}.jpg`
}));
export const gameBoard = document.querySelector(".game-board");
export function createCard(cardData) {
    const cardContainer = document.createElement("div");
    cardContainer.className = "card-container";
    const card = document.createElement("div");
    card.className = "memory-card";
    card.setAttribute("data-image-src", cardData.imageSrc);
    const front = document.createElement("div");
    front.className = "front";
    front.style.backgroundImage = `url('${cardData.imageSrc}')`;
    const back = document.createElement("div");
    back.className = "back";
    const span = document.createElement("span");
    span.textContent = cardData.id;
    back.appendChild(span);
    card.appendChild(front);
    card.appendChild(back);
    cardContainer.appendChild(card);
    card.addEventListener("click", () => {
        handleCardClick(card);
    });
    return cardContainer;
}
function handleCardClick(card) {
    card.classList.add("flip");
    const flipedSound = document.getElementById("flip");
    flipedSound === null || flipedSound === void 0 ? void 0 : flipedSound.play();
    checkForFlippedCards();
}
function checkForFlippedCards() {
    const flippedCards = document.querySelectorAll(".memory-card.flip");
    if (flippedCards.length === 2) {
        checkForMatch(flippedCards[0], flippedCards[1]);
    }
}
function checkForMatch(card1, card2) {
    setTimeout(() => {
        let isMatch = false;
        if (card1.getAttribute("data-image-src") === card2.getAttribute("data-image-src")) {
            isMatch = true;
        }
        if (isMatch) {
            card1.classList.add("matched");
            card2.classList.add("matched");
            card1.classList.remove("flip");
            card2.classList.remove("flip");
            onCardMatch();
        }
        else {
            const failSound = document.getElementById("fail");
            failSound === null || failSound === void 0 ? void 0 : failSound.play();
            card1.classList.remove("flip");
            card2.classList.remove("flip");
        }
    }, 1000);
}
function updateProgressBar() {
    const progressBar = document.getElementById("gameProgress");
    const progress = (matchedPairs / totalPairs) * 100;
    progressBar.style.width = `${progress}%`;
    progressBar.setAttribute("aria-valuenow", progress.toString());
    progressBar.querySelector(".progress-text").textContent = `${Math.round(progress)}%`;
}
function onCardMatch() {
    matchedPairs++;
    updateProgressBar();
    const matchedSound = document.getElementById("good");
    const gameOver = document.getElementById("game-over");
    matchedSound === null || matchedSound === void 0 ? void 0 : matchedSound.play();
    if (matchedPairs === totalPairs) {
        setTimeout(() => {
            alert("Winner");
        }, 500);
        gameOver === null || gameOver === void 0 ? void 0 : gameOver.play();
    }
}
