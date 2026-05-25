// --- CUSTOM CURSOR LOGIC ---
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let cursorX = mouseX;
let cursorY = mouseY;
let followerX = mouseX;
let followerY = mouseY;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Animation loop for spring physics custom cursor
function animateCursor() {
  // Lerp for inner cursor (fast follow)
  cursorX += (mouseX - cursorX) * 0.25;
  cursorY += (mouseY - cursorY) * 0.25;
  cursor.style.left = `${cursorX}px`;
  cursor.style.top = `${cursorY}px`;

  // Lerp for outer circle follower (slower smooth follow)
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = `${followerX}px`;
  follower.style.top = `${followerY}px`;

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Custom cursor hover states for interactive elements
const hoverTriggers = document.querySelectorAll('.cursor-hover-trigger');
hoverTriggers.forEach(trigger => {
  trigger.addEventListener('mouseenter', () => {
    document.body.classList.add('cursor-hovered');
  });
  trigger.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-hovered');
  });
});


// --- PORTRAIT GRID COORDINATES HOVER EFFECT ---
const portraitFrame = document.querySelector('.hero-visual-frame');
const coordLabel = document.getElementById('coord-label');

if (portraitFrame && coordLabel) {
  portraitFrame.addEventListener('mousemove', (e) => {
    const rect = portraitFrame.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element
    const y = e.clientY - rect.top;  // y position within the element
    
    // Convert to percentages or custom coordinate values
    const xPercent = ((x / rect.width) * 100).toFixed(1);
    const yPercent = ((y / rect.height) * 100).toFixed(1);
    
    // Generate playful financial/economic analysis markers based on cursor position
    const vnIndexMock = (1200 + (x / rect.width) * 80).toFixed(2);
    const gdpGrowthMock = (5.5 + (y / rect.height) * 2.5).toFixed(2);
    
    coordLabel.textContent = `VNIndex: ${vnIndexMock} / GDP: +${gdpGrowthMock}%`;
  });
}

// --- DYNAMIC GEOMETRIC SCROLL REVEALS ---
const revealElements = document.querySelectorAll(
  '.profile-section, .experience-section, .skills-section, .projects-section, .contact-section, .reveal-text, .edu-card, .timeline-item, .project-card'
);

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => {
    el.classList.add('reveal-init');
    revealObserver.observe(el);
  });
} else {
  // Fallback for older browsers
  revealElements.forEach(el => el.classList.add('revealed'));
}
