// script.js

// === Background Slideshow Logic ===
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function switchSlide() {
    // Remove active from current slide (starts fade out)
    slides[currentSlide].classList.remove('active');
    
    // Move to next slide
    currentSlide = (currentSlide + 1) % slides.length;
    
    // Add active to next slide (starts fade in)
    slides[currentSlide].classList.add('active');
}

// Switch slides every 5 seconds
setInterval(switchSlide, 5000);

// === Contact Modal Logic ===
const contactBtn = document.getElementById('btn-contact');
const modal = document.getElementById('contact-modal');
const closeBtn = document.querySelector('.close-btn');

// Open Modal
contactBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    // Trigger reflow to ensure transition works
    modal.offsetHeight;
    modal.classList.add('show');
});

// Close Modal (X button)
closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    // Wait for animation to complete before hiding
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
});

// Close Modal (Clicking outside the form)
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
        // Wait for animation to complete before hiding
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
});


