// Button to reveal/hide message
document.getElementById('revealButton').addEventListener('click', function() {
    const message = document.getElementById('message');
    message.classList.toggle('hidden');
    this.textContent = message.classList.contains('hidden') ? 'Click for a Special Message' : 'Hide Message';
});

// Randomize confetti colors and positions
const confettiPieces = document.querySelectorAll('.confetti-piece');
const colors = ['#ff69b4', '#ff1493', '#dc143c', '#ffb3ba', '#ffffff', '#ffcccc'];

confettiPieces.forEach((piece, index) => {
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.left = Math.random() * 100 + '%';
    piece.style.animationDelay = Math.random() * 5 + 's';
    piece.style.animationDuration = (6 + Math.random() * 4) + 's';
});

// Randomize teddy bear colors and positions
const teddyBears = document.querySelectorAll('.teddy-bear');
const teddyColors = ['#ffb3ba', '#ff69b4', '#ffcccc', '#ffffff'];

teddyBears.forEach((bear, index) => {
    const color = teddyColors[Math.floor(Math.random() * teddyColors.length)];
    bear.style.setProperty('--bear-color', color);
    bear.style.left = Math.random() * 100 + '%';
    bear.style.animationDelay = Math.random() * 5 + 's';
    bear.style.animationDuration = (8 + Math.random() * 4) + 's';
});

// Randomize couple colors and positions
const couples = document.querySelectorAll('.couple');
const coupleColors = ['#ffb3ba', '#ff69b4', '#ffcccc', '#ffffff'];

couples.forEach((couple, index) => {
    const color = coupleColors[Math.floor(Math.random() * coupleColors.length)];
    couple.style.setProperty('--couple-color', color);
    couple.style.left = Math.random() * 100 + '%';
    couple.style.animationDelay = Math.random() * 5 + 's';
    couple.style.animationDuration = (10 + Math.random() * 5) + 's';
});