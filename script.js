document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const questionCard = document.getElementById('question-card');
    const successCard = document.getElementById('success-card');
    const heartsBg = document.getElementById('heartsBg');

    // Handle "Yes" click
    yesBtn.addEventListener('click', () => {
        questionCard.classList.add('hidden');
        successCard.classList.remove('hidden');
        createConfetti();
        clearInterval(moveInterval); // Stop the button from moving
    });

    // Handle "No" hover (Desktop) and click (Mobile fallback)
    const moveNoButton = () => {
        const containerRect = questionCard.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        
        // Calculate max positions within the viewport
        const maxX = window.innerWidth - btnRect.width - 20;
        const maxY = window.innerHeight - btnRect.height - 20;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = 'fixed'; // Switch to fixed to move freely
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    };

    // Continuous movement loop
    const moveInterval = setInterval(moveNoButton, 800); // Move every 800ms

    // Proximity detection
    document.addEventListener('mousemove', (e) => {
        if (questionCard.classList.contains('hidden')) return; // Don't move if success screen is shown

        const btnRect = noBtn.getBoundingClientRect();
        const btnCenterX = btnRect.left + btnRect.width / 2;
        const btnCenterY = btnRect.top + btnRect.height / 2;

        const distanceX = e.clientX - btnCenterX;
        const distanceY = e.clientY - btnCenterY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        // If cursor is within 100px of the button center, move it
        if (distance < 100) {
            moveNoButton();
        }
    });

    noBtn.addEventListener('click', moveNoButton); // For mobile touch fallback

    // Create background hearts
    function createHearts() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4-7s
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        
        heartsBg.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }

    setInterval(createHearts, 300);

    // Simple Confetti Effect
    function createConfetti() {
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = ['#ff4d6d', '#ff8fa3', '#ffd700', '#fff'][Math.floor(Math.random() * 4)];
            confetti.style.zIndex = '100';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: `translateY(0) rotate(0)`, opacity: 1 },
                { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            animation.onfinish = () => confetti.remove();
        }
    }
});
