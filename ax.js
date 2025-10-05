const textToType = document.getElementById('text-to-type').innerText;
const inputArea = document.getElementById('input-area');
const startButton = document.getElementById('start-button');
const timerDisplay = document.getElementById('timer');
const wpmDisplay = document.getElementById('wpm');

let startTime;
let timerInterval;

function startGame() {
    startTime = new Date();
    inputArea.value = '';
    inputArea.disabled = false;
    inputArea.focus();
    startButton.disabled = true;
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const currentTime = new Date();
    const timeElapsed = Math.floor((currentTime - startTime) / 1000);
    timerDisplay.innerText = timeElapsed;
    const wordsTyped = inputArea.value.trim().split(' ').length;
    const wpm = Math.floor((wordsTyped / timeElapsed) * 60);
    wpmDisplay.innerText = wpm;
}

function endGame() {
    clearInterval(timerInterval);
    inputArea.disabled = true;
    startButton.disabled = false;
}

inputArea.addEventListener('input', () => {
    if (inputArea.value === textToType) {
        endGame();
    }
});

startButton.addEventListener('click', startGame);
