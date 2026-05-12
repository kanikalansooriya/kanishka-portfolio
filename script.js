// --- Dark Mode Toggle ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Check for saved user preference, if any, on load of the website
if (localStorage.getItem('theme') === 'light') {
    body.classList.remove('dark-mode');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
} else {
    // Default to dark mode
    body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    }
});

// --- Mobile Navigation Toggle ---
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const i = mobileBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        i.classList.remove('fa-bars');
        i.classList.add('fa-xmark');
    } else {
        i.classList.remove('fa-xmark');
        i.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const i = mobileBtn.querySelector('i');
        i.classList.remove('fa-xmark');
        i.classList.add('fa-bars');
    });
});

// --- Typing Effect ---
const typingText = document.getElementById('typing-text');
const roles = ['Frontend Developer', 'MIS Undergraduate', 'Flutter Developer', 'UI/UX Enthusiast'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 150;
let erasingDelay = 100;
let newTextDelay = 2000; // Delay between current and next text

function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let delay = isDeleting ? erasingDelay : typingDelay;
    
    if (!isDeleting && charIndex === currentRole.length) {
        // Pause at end
        delay = newTextDelay;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        // Move to next role
        roleIndex++;
        if (roleIndex >= roles.length) {
            roleIndex = 0;
        }
        delay = 500;
    }
    
    setTimeout(type, delay);
}

// --- Scroll Reveal Animations ---
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            // Optional: remove this else block if you only want animations to happen once
            entry.target.classList.remove('active');
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// --- Floating Particles Background (Canvas) ---
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() * 1) - 0.5;
        this.speedY = (Math.random() * 1) - 0.5;
        this.color = body.classList.contains('dark-mode') ? 'rgba(142, 228, 175, 0.2)' : 'rgba(92, 219, 149, 0.3)';
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }
    
    draw() {
        ctx.fillStyle = body.classList.contains('dark-mode') ? 'rgba(142, 228, 175, 0.3)' : 'rgba(92, 219, 149, 0.4)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.width * canvas.height) / 15000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Scroll progress bar
const progressFill = document.querySelector('.scroll-progress-fill');
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
});

// Ripple click effect
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.querySelector('.ripple');
    if (ripple) ripple.remove();
    button.appendChild(circle);

    setTimeout(() => {
        circle.remove();
    }, 700);
}

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', createRipple);
});

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

// Update particle color when theme changes
themeToggle.addEventListener('click', () => {
    // Redraw particles slightly to reflect new theme
    initParticles();
});

// --- Contact Form Validation & Submit (Formspree Integration) ---
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (name === '' || email === '' || message === '') {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.className = "form-status error";
        return;
    }
    
    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
    }
    
    // Show sending state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;
    formStatus.textContent = '';
    
    // Submit to Formspree
    fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            formStatus.textContent = "Message sent successfully! I will get back to you soon.";
            formStatus.className = "form-status success";
            contactForm.reset();
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        } else {
            throw new Error('Network response was not ok');
        }
    })
    .catch(error => {
        formStatus.textContent = "Error sending message. Please try again.";
        formStatus.className = "form-status error";
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
        console.error('Form submission error:', error);
    });
});

// --- Animated Stats Counters ---
function animateStatsCounters() {
    const counters = document.querySelectorAll('.about-stats-grid .stat-number');
    const statsSection = document.querySelector('.about-stats-grid');
    let animated = false;

    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.target, 10) || 0;
        let count = 0;
        const step = Math.max(Math.ceil(target / 100), 1);

        const tick = () => {
            count += step;
            counter.textContent = count >= target ? target : count;
            if (count < target) {
                setTimeout(tick, 20);
            }
        };

        tick();
    };

    if (!statsSection || counters.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(animateCounter);
                obs.unobserve(statsSection);
            }
        });
    }, { threshold: 0.35 });

    observer.observe(statsSection);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, newTextDelay + 250);
    animateStatsCounters();
});

function openCertificate(src) {
    document.getElementById("certificateModal").style.display = "flex";
    document.getElementById("certificateImg").src = src;
}

function closeCertificate() {
    document.getElementById("certificateModal").style.display = "none";
}

let currentSlide = 0;

function moveSlide(direction) {
    const slider = document.getElementById("certSlider");
    const slides = document.querySelectorAll(".cert-slide");

    currentSlide += direction;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// --- Custom Cursor ---
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Add hover effect to interactive elements
const hoverElements = document.querySelectorAll('a, button, .btn, .stat-card, .project-card, .skill-category, .education-card, .cert-slide, .slider-btn');

hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
    });
});

// Add pressed effect
document.addEventListener('mousedown', () => {
    cursor.classList.add('cursor-pressed');
});

document.addEventListener('mouseup', () => {
    cursor.classList.remove('cursor-pressed');
});

