// Smooth Navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Welcome Message
window.addEventListener('load', function() {
    console.log("Welcome to Shraddha's Portfolio!");
});


// Current Year in Footer
const footer = document.querySelector('footer p');

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Shraddha Ghotekar | All Rights Reserved`;
}


// Project Card Animation
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = '0.3s';
    });
});


// Contact Email Validation
function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

console.log("Portfolio JavaScript Loaded Successfully!");
