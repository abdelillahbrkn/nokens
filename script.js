const envelope = document.getElementById('envelope-trigger');
const inviteOverlay = document.getElementById('invite-overlay');

envelope.addEventListener('click', () => {
    envelope.classList.add('open');

    setTimeout(() => {
        inviteOverlay.classList.add('active');
        createSparkles();
    }, 800);
});
let hasPlayed = false;

envelope.addEventListener('click', () => {
    if (!hasPlayed) {
        openSound.play();
        hasPlayed = true;
    }

    envelope.classList.add('open');
});

function createSparkles() {
    const container = document.querySelector('.invite-content');
    const emojis = ['✨', '💖', '🎀', '💅', '👠'];
    
    for(let i=0; i<12; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        sparkle.style.left = Math.random() * 90 + '%';
        sparkle.style.top = Math.random() * 80 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(sparkle);
    }
}