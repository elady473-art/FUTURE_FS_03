
// Mobile menu
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    alert("Mobile menu would appear here (fully responsive).");
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Fade-in on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Hero parallax
const heroBg = document.getElementById('hero-bg');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < 800) heroBg.style.transform = `scale(${1 + scrollY * 0.0008})`;
});

// Program image movement
window.addEventListener('scroll', () => {
    document.querySelectorAll('.program-image').forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const progress = (window.innerHeight - rect.top) / (window.innerHeight * 1.3);
            img.style.transform = `translateX(${(progress - 0.5) * 70}px)`;
        }
    });
});

function showJoinDialog() {
    document.getElementById('join-dialog').classList.remove('hidden');
    document.getElementById('join-dialog').classList.add('flex');
}
function hideJoinDialog() {
    const d = document.getElementById('join-dialog');
    d.classList.add('hidden');
    d.classList.remove('flex');
}

console.log("%cPOWERHOUSE Gym - Complete Professional Website with Custom Footer Ready!", "color:#dc2626; font-size:16px; font-weight:bold");
