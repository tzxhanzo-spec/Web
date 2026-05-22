/* ============================================
   ROMANTIC WEBSITE - For My Love
   Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initLoader();
    initCursor();
    initFloatingHearts();
    initSparkles();
    initTypingEffect();
    initScrollReveal();
    initMusicPlayer();
    initLoveCounter();
    initSmoothScroll();
});

// ===== Page Loader =====
function initLoader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) return;

    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2500);
}

// ===== Custom Cursor - Heart =====
function initCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = document.createElement('div');
    cursor.className = 'cursor-heart';
    cursor.innerHTML = '💖';
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect
    document.querySelectorAll('a, button, .envelope, .photo-card, .gallery-item').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.innerHTML = '💕';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.innerHTML = '💖';
        });
    });
}

// ===== Floating Hearts =====
function initFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;

    const hearts = ['💖', '💕', '💗', '💓', '💝', '❤️', '🌹', '✨'];

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
        container.appendChild(heart);
    }
}

// ===== Sparkle Effect =====
function initSparkles() {
    const sparkleCount = 30;

    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = (Math.random() * 5) + 's';
        sparkle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(sparkle);
    }
}

// ===== Typing Effect =====
function initTypingEffect() {
    const typingElement = document.querySelector('.hero-typing');
    if (!typingElement) return;

    const texts = [
        'You are my sunshine...',
        'My heart beats for you...',
        'Forever and always...',
        'You complete me...',
        'I love you to the moon and back...'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

// ===== Scroll Reveal =====
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(el => observer.observe(el));
}

// ===== Music Player =====
function initMusicPlayer() {
    const player = document.querySelector('.music-player');
    if (!player) return;

    let isPlaying = false;
    let currentTrack = 0;
    const tracks = [
        { title: 'Perfect', artist: 'Ed Sheeran', src: 'music/romantic.mp3' },
        { title: 'A Thousand Years', artist: 'Cristina Perri', src: 'music/sad-love.mp3' },
    ];

    const playBtn = player.querySelector('.play');
    const prevBtn = player.querySelector('.prev');
    const nextBtn = player.querySelector('.next');
    const progressBar = player.querySelector('.music-progress-bar');
    const cover = player.querySelector('.music-cover');
    const titleEl = player.querySelector('.music-info h4');
    const artistEl = player.querySelector('.music-info p');

    // Create audio element
    const audio = new Audio();
    audio.src = tracks[0].src;

    function togglePlay() {
        if (isPlaying) {
            audio.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            cover.classList.remove('playing');
        } else {
            audio.play().catch(e => console.log('Audio play failed:', e));
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            cover.classList.add('playing');
        }
        isPlaying = !isPlaying;
    }

    function loadTrack(index) {
        currentTrack = index;
        audio.src = tracks[index].src;
        titleEl.textContent = tracks[index].title;
        artistEl.textContent = tracks[index].artist;

        // Update playlist active
        document.querySelectorAll('.playlist-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        if (isPlaying) {
            audio.play().catch(e => console.log('Audio play failed:', e));
        }
    }

    playBtn.addEventListener('click', togglePlay);

    prevBtn.addEventListener('click', () => {
        const newIndex = (currentTrack - 1 + tracks.length) % tracks.length;
        loadTrack(newIndex);
    });

    nextBtn.addEventListener('click', () => {
        const newIndex = (currentTrack + 1) % tracks.length;
        loadTrack(newIndex);
    });

    // Progress bar
    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = progress + '%';
        }
    });

    audio.addEventListener('ended', () => {
        const newIndex = (currentTrack + 1) % tracks.length;
        loadTrack(newIndex);
    });

    // Playlist items
    document.querySelectorAll('.playlist-item').forEach((item, index) => {
        item.addEventListener('click', () => loadTrack(index));
    });
}

// ===== Love Counter =====
function initLoveCounter() {
    const counter = document.querySelector('.love-counter');
    if (!counter) return;

    // Set your anniversary date here
    const startDate = new Date('2026-05-10'); // Change this to your actual date

    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(3, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCounter();
    setInterval(updateCounter, 1000);
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===== Create Floating Hearts on Click =====
document.addEventListener('click', (e) => {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = '24px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'floatHeart 3s ease-out forwards';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
});

// ===== Export =====
window.RomanticWebsite = {
    initMusicPlayer,
    initLoveCounter,
    initTypingEffect
};
