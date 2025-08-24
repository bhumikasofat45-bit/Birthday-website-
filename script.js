// --- Section 1: Rating Meter with Automatic Scroll-Triggered Slider ---

const ratingMeter = document.querySelector('.rating-meter');
const loveSlider = document.querySelector('.love-slider');
const brokenMessage = document.querySelector('.broken-message');

const animationDuration = 3000; // 3 seconds
let animationStarted = false;

function animateSlider() {
    const startTime = Date.now();

    function updateSlider() {
        const currentTime = Date.now();
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / animationDuration, 1);

        loveSlider.value = progress * 100;

        if (loveSlider.value >= 98) {
            brokenMessage.classList.add('active');
        }

        if (progress < 1) {
            requestAnimationFrame(updateSlider);
        }
    }
    updateSlider();
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !animationStarted) {
            animateSlider();
            animationStarted = true;
            observer.unobserve(entry.target);
        }
    });
});
observer.observe(ratingMeter);


// --- Section 2: "Catch the Hearts" Mini-Game ---

const scoreDisplay = document.getElementById('score');
const gameArea = document.querySelector('.game-area');
const finalMessage = document.querySelector('.final-message');
let score = 0;
const totalHeartsToCatch = 10;
let heartInterval;
let gameIsRunning = false;

function createHeart() {
    if (!gameIsRunning) {
        return;
    }

    const heart = document.createElement('div');
    heart.textContent = '❤️';
    heart.classList.add('heart');
    heart.style.left = `${Math.random() * (gameArea.clientWidth - 50)}px`;
    heart.style.top = `${Math.random() * (gameArea.clientHeight - 50)}px`;

    gameArea.appendChild(heart);

    const heartTimeout = setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
    }, 3000);

    heart.addEventListener('click', () => {
        if (!gameIsRunning) return;
        
        score++;
        scoreDisplay.textContent = score;
        heart.remove();
        clearTimeout(heartTimeout);

        if (score >= totalHeartsToCatch) {
            endGame();
        }
    });
}

function startGame() {
    if (gameIsRunning) return;
    
    gameIsRunning = true;
    score = 0;
    scoreDisplay.textContent = score;
    finalMessage.style.display = 'none';

    heartInterval = setInterval(createHeart, 800);
}

function endGame() {
    gameIsRunning = false;
    clearInterval(heartInterval);
    
    while (gameArea.firstChild) {
        gameArea.removeChild(gameArea.firstChild);
    }

    finalMessage.style.display = 'block';
}

startGame();

function generateCompliment() {
  const compliments = [
    "Stop being so cute, it’s unfair.",
    "If you were a song, I’d never hit skip.",
    "I could listen to your voice for hours.",
    "You have a heart of gold 💛",
    "You’re amazing just the way you are 🌸",
    "You make my world brighter 🌟",
    "I think you're the sun and I'm a sunflower, because I can't keep my eyes off you",
    "Just always be the great person that you are.",
    "Your smile is literally the cutest thing ever."
  ];
  
  const randomIndex = Math.floor(Math.random() * compliments.length);
  document.getElementById("compliment").textContent = compliments[randomIndex];
}

// Confetti burst on page load
window.onload = function () {
    confetti({
        particleCount: 200,
        spread: 90,
        origin: { y: 0.6 }
    });

    // Optional: Make it burst again after a delay
    setTimeout(() => {
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });
    }, 1500);
};